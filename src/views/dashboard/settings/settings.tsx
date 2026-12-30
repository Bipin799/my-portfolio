import { useEffect, useState, type FormEvent } from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useAppTheme } from '@/contexts/theme-context';
import {
  useChangePasswordMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from '@/store/api/api-slice';
import { motion } from 'framer-motion';

function extractErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = (error as { data?: { message?: string } }).data;
    if (typeof data?.message === 'string' && data.message.length > 0) {
      return data.message;
    }
  }
  return fallback;
}

export const Settings = () => {
  const { mode, toggleTheme, colorPreset, setMode, setColorPreset } = useAppTheme();
  const { data: settingsResponse, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isSaving }] = useUpdateSettingsMutation();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [saveMessage, setSaveMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const serverSettings = settingsResponse?.data?.settings;
    if (!serverSettings) return;
    setEmailNotifications(serverSettings.emailNotifications);
    if (serverSettings.themeMode === 'light' || serverSettings.themeMode === 'dark') {
      setMode(serverSettings.themeMode);
    }
    setColorPreset(serverSettings.colorPreset);
  }, [settingsResponse, setMode, setColorPreset]);

  const handleSave = async () => {
    setSaveMessage(null);
    try {
      await updateSettings({
        emailNotifications,
        themeMode: mode,
        colorPreset,
      }).unwrap();
      setSaveMessage({ type: 'success', text: 'Settings saved successfully.' });
    } catch (error) {
      setSaveMessage({
        type: 'error',
        text: extractErrorMessage(error, 'Could not save settings. Make sure the API is running.'),
      });
    }
  };

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordMessage(null);
    if (newPassword.length < 8) {
      setPasswordMessage({
        type: 'error',
        text: 'New password must be at least 8 characters.',
      });
      return;
    }

    try {
      await changePassword({ currentPassword, newPassword }).unwrap();
      setCurrentPassword('');
      setNewPassword('');
      setShowPasswordForm(false);
      setPasswordMessage({ type: 'success', text: 'Password updated successfully.' });
    } catch (error) {
      setPasswordMessage({
        type: 'error',
        text: extractErrorMessage(error, 'Could not update password.'),
      });
    }
  };

  return (
    <MainCard className="flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account preferences and notification controls.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="glass-card border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading text-lg font-bold">
              Application Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <label
                  htmlFor="email-notifications"
                  className="cursor-pointer text-sm font-semibold text-foreground"
                >
                  Email Notifications
                </label>
                <p className="text-xs text-muted-foreground">
                  Receive digest summaries and alert updates.
                </p>
              </div>
              <Switch
                id="email-notifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
                disabled={isLoading || isSaving}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <label
                  htmlFor="dark-theme-mode"
                  className="cursor-pointer text-sm font-semibold text-foreground"
                >
                  Dark Theme Mode
                </label>
                <p className="text-xs text-muted-foreground">
                  Toggle application light or dark visual aesthetic.
                </p>
              </div>
              <Switch
                id="dark-theme-mode"
                checked={mode === 'dark'}
                onCheckedChange={toggleTheme}
              />
            </div>

            <Separator />

            <div className="flex flex-col items-start gap-3">
              <div className="flex flex-col gap-0.5">
                <h2 className="text-sm font-semibold text-foreground">Account Security</h2>
                <p className="text-xs text-muted-foreground">
                  Update password and configure two-factor authentication.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => {
                  setPasswordMessage(null);
                  setShowPasswordForm((prev) => !prev);
                }}
              >
                {showPasswordForm ? 'Cancel' : 'Change Password'}
              </Button>

              {showPasswordForm && (
                <form
                  onSubmit={handlePasswordSubmit}
                  className="flex w-full max-w-sm flex-col gap-3 pt-1"
                >
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="current-password"
                      className="text-xs font-medium text-foreground"
                    >
                      Current Password
                    </label>
                    <Input
                      id="current-password"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="new-password" className="text-xs font-medium text-foreground">
                      New Password
                    </label>
                    <Input
                      id="new-password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      minLength={8}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    className="w-fit rounded-xl"
                    disabled={isChangingPassword}
                  >
                    {isChangingPassword ? 'Updating...' : 'Update Password'}
                  </Button>
                </form>
              )}

              {passwordMessage && (
                <p
                  role="status"
                  className={
                    passwordMessage.type === 'success'
                      ? 'text-xs text-emerald-600 dark:text-emerald-400'
                      : 'text-xs text-destructive'
                  }
                >
                  {passwordMessage.text}
                </p>
              )}
            </div>

            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {saveMessage ? (
                <p
                  role="status"
                  className={
                    saveMessage.type === 'success'
                      ? 'text-xs text-emerald-600 dark:text-emerald-400'
                      : 'text-xs text-destructive'
                  }
                >
                  {saveMessage.text}
                </p>
              ) : (
                <span />
              )}
              <Button
                variant="gradient"
                className="rounded-xl px-6"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </MainCard>
  );
};

export default Settings;

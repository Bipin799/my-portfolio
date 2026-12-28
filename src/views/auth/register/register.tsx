import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// third-party
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { authApi, getApiErrorMessage } from '@/services/api/auth-api';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Lock, Mail, User } from 'lucide-react';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await authApi.register({ name: name.trim(), email: email.trim(), password });
      navigate('/login', { replace: true, state: { registrationComplete: true } });
    } catch (requestError) {
      setError(
        getApiErrorMessage(requestError, 'Unable to create your account. Please try again.')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div className="pointer-events-none absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <Link
        to="/"
        className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-xl p-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="glass-card border-border/80 shadow-2xl">
          <CardHeader className="pb-6 text-center">
            <CardTitle className="font-heading text-3xl font-extrabold">
              <span className="gradient-brand">Create Account</span>
            </CardTitle>
            <CardDescription className="mt-1 text-muted-foreground">
              Create an account to access your workspace
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <p
                className="mb-4 rounded-xl bg-destructive/15 p-3 text-center text-sm text-destructive"
                role="alert"
              >
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="register-name"
                  className="text-xs font-semibold uppercase text-muted-foreground"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="register-name"
                    autoComplete="name"
                    required
                    minLength={2}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your full name"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="register-email"
                  className="text-xs font-semibold uppercase text-muted-foreground"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="register-password"
                  className="text-xs font-semibold uppercase text-muted-foreground"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="register-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 8 characters"
                    className="pl-10"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="gradient"
                disabled={loading}
                className="h-11 w-full gap-2 rounded-xl text-base font-bold shadow-md shadow-primary/25"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Register'
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary hover:underline">
                Sign In
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default Register;

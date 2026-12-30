// third-party
import { z } from 'zod';

export const updateSettingsSchema = z.object({
  emailNotifications: z.boolean().optional(),
  themeMode: z.enum(['light', 'dark']).optional(),
  colorPreset: z.enum(['default', 'purple', 'cyan', 'green', 'orange', 'red']).optional(),
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;

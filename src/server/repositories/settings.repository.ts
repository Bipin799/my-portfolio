// projects-imports
import { prisma } from '../lib/prisma';
import type { UpdateSettingsInput } from '../validators/settings.validator';

export const settingsRepository = {
  findByUserId(userId: string) {
    return prisma.userSettings.findUnique({
      where: { userId },
      select: {
        emailNotifications: true,
        themeMode: true,
        colorPreset: true,
        updatedAt: true,
      },
    });
  },

  upsert(userId: string, data: UpdateSettingsInput) {
    return prisma.userSettings.upsert({
      where: { userId },
      update: data,
      create: {
        userId,
        emailNotifications: data.emailNotifications ?? true,
        themeMode: data.themeMode ?? 'dark',
        colorPreset: data.colorPreset ?? 'default',
      },
      select: {
        emailNotifications: true,
        themeMode: true,
        colorPreset: true,
        updatedAt: true,
      },
    });
  },
};

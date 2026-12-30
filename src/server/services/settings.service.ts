// projects-imports
import { settingsRepository } from '../repositories/settings.repository';
import type { UpdateSettingsInput } from '../validators/settings.validator';

export const settingsService = {
  async getSettings(userId: string) {
    const existing = await settingsRepository.findByUserId(userId);
    if (existing) {
      return existing;
    }

    return settingsRepository.upsert(userId, {});
  },

  async updateSettings(userId: string, input: UpdateSettingsInput) {
    return settingsRepository.upsert(userId, input);
  },
};

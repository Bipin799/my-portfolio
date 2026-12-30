// third-party
import { requireAuth } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { settingsService } from '@/server/services/settings.service';
import { updateSettingsSchema } from '@/server/validators/settings.validator';

export async function GET() {
  try {
    const session = await requireAuth();
    const settings = await settingsService.getSettings(session.sub);

    return jsonSuccess({ settings });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireAuth();
    const body = await request.json();
    const input = updateSettingsSchema.parse(body);
    const settings = await settingsService.updateSettings(session.sub, input);

    return jsonSuccess({ settings }, { message: 'Settings saved successfully.' });
  } catch (error) {
    return handleRouteError(error);
  }
}

// third-party
import { requireAuth } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { authService } from '@/server/services/auth.service';
import { changePasswordSchema } from '@/server/validators/auth.validator';

export async function PATCH(request: Request) {
  try {
    const session = await requireAuth();
    const body = await request.json();
    const input = changePasswordSchema.parse(body);
    await authService.changePassword(session.sub, input);

    return jsonSuccess(null, { message: 'Password updated successfully.' });
  } catch (error) {
    return handleRouteError(error);
  }
}

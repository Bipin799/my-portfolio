// third-party
import { requireAuth } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { authService } from '@/server/services/auth.service';

export async function GET() {
  try {
    const session = await requireAuth();
    const user = await authService.getCurrentUser(session.sub);

    return jsonSuccess({ user }, { extra: { user } });
  } catch (error) {
    return handleRouteError(error);
  }
}

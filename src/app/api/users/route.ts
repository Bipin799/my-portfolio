// third-party
import { requireRole } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { userService } from '@/server/services/user.service';

export async function GET() {
  try {
    await requireRole('ADMIN', 'USER');
    const users = await userService.listUsers();

    return jsonSuccess({ users }, { extra: { users } });
  } catch (error) {
    return handleRouteError(error);
  }
}

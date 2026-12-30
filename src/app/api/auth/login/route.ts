// third-party
import { SESSION_COOKIE_OPTIONS } from '@/server/lib/auth';
import { serverEnv } from '@/server/lib/env';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { authService } from '@/server/services/auth.service';
import { loginSchema } from '@/server/validators/auth.validator';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = loginSchema.parse(body);
    const { user, token } = await authService.login(input);

    const response = jsonSuccess({ user }, { message: 'Signed in successfully.', extra: { user } });
    response.cookies.set(serverEnv.COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}

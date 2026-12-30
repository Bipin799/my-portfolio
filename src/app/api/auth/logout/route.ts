// third-party
import { SESSION_COOKIE_OPTIONS } from '@/server/lib/auth';
import { serverEnv } from '@/server/lib/env';
import { jsonSuccess } from '@/server/lib/response';

export async function POST() {
  const response = jsonSuccess(null, { message: 'Signed out successfully.' });
  response.cookies.set(serverEnv.COOKIE_NAME, '', { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
  return response;
}

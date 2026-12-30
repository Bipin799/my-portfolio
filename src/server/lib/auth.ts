// third-party
import { cookies } from 'next/headers';

// projects-imports
import { isProduction, serverEnv } from './env';
import { forbidden, unauthorized } from './errors';
import { type SessionTokenPayload, verifySessionToken } from './jwt';

export async function getSessionUser(): Promise<SessionTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(serverEnv.COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    return verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function requireAuth(): Promise<SessionTokenPayload> {
  const user = await getSessionUser();
  if (!user) {
    throw unauthorized('Authentication required. Please sign in.');
  }
  return user;
}

export async function requireRole(
  ...allowedRoles: Array<'ADMIN' | 'USER'>
): Promise<SessionTokenPayload> {
  const user = await requireAuth();
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    throw forbidden('Insufficient permissions for this resource.');
  }
  return user;
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: isProduction,
  maxAge: 7 * 24 * 60 * 60,
  path: '/',
};

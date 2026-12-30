// third-party
import jwt, { type SignOptions } from 'jsonwebtoken';

// projects-imports
import { serverEnv } from './env';

export interface SessionTokenPayload {
  sub: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

export function signSessionToken(payload: SessionTokenPayload): string {
  const options: SignOptions = {
    expiresIn: serverEnv.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };

  return jwt.sign(payload, serverEnv.JWT_SECRET, options);
}

export function verifySessionToken(token: string): SessionTokenPayload {
  const decoded = jwt.verify(token, serverEnv.JWT_SECRET);

  if (
    typeof decoded !== 'object' ||
    decoded === null ||
    typeof decoded.sub !== 'string' ||
    typeof decoded.email !== 'string' ||
    (decoded.role !== 'ADMIN' && decoded.role !== 'USER')
  ) {
    throw new Error('Invalid token payload');
  }

  return {
    sub: decoded.sub,
    email: decoded.email,
    role: decoded.role,
  };
}

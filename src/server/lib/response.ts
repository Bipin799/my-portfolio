// third-party
import { Prisma } from '@prisma/client';
import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

// projects-imports
import { isProduction } from './env';
import { AppError } from './errors';

export function jsonSuccess<T>(
  data: T,
  options?: { status?: number; message?: string; extra?: Record<string, unknown> }
) {
  const status = options?.status ?? 200;
  return NextResponse.json(
    {
      success: true,
      data,
      ...(options?.message ? { message: options.message } : {}),
      ...(options?.extra ?? {}),
    },
    { status }
  );
}

export function handleRouteError(err: unknown) {
  let statusCode = 500;
  let code = 'INTERNAL_SERVER_ERROR';
  let message = 'An unexpected error occurred.';
  let details: unknown;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;
    details = err.details;
  } else if (err instanceof ZodError) {
    statusCode = 400;
    code = 'VALIDATION_ERROR';
    message = 'Validation failed';
    details = err.flatten().fieldErrors;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      statusCode = 409;
      code = 'UNIQUE_CONSTRAINT';
      message = 'A record with that value already exists.';
    } else if (err.code === 'P2025') {
      statusCode = 404;
      code = 'NOT_FOUND';
      message = 'Requested record was not found.';
    }
  } else if (err instanceof Error && !isProduction) {
    message = err.message;
  }

  if (statusCode >= 500) {
    console.error('[api error]', err);
  }

  return NextResponse.json(
    {
      success: false,
      message,
      error: {
        code,
        message,
        ...(details !== undefined ? { details } : {}),
      },
    },
    { status: statusCode }
  );
}

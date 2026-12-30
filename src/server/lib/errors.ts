export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, message: string, code = 'APP_ERROR', details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const unauthorized = (message = 'Authentication required') =>
  new AppError(401, message, 'UNAUTHORIZED');

export const forbidden = (message = 'You do not have permission to perform this action') =>
  new AppError(403, message, 'FORBIDDEN');

export const notFound = (message = 'Resource not found') => new AppError(404, message, 'NOT_FOUND');

export const conflict = (message = 'Resource already exists') =>
  new AppError(409, message, 'CONFLICT');

export const badRequest = (message = 'Invalid request', details?: unknown) =>
  new AppError(400, message, 'BAD_REQUEST', details);

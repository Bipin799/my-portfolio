const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

export const appEnv = {
  apiBaseUrl: apiBaseUrl || '/api',
  environment: process.env.NODE_ENV || 'development',
} as const;

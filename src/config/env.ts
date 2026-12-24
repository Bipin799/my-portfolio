const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const appEnv = {
  apiBaseUrl: apiBaseUrl || '/api',
  environment: import.meta.env.VITE_APP_ENV || 'development',
} as const;

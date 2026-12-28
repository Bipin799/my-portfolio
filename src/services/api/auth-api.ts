// third-party
import type { AuthUser, LoginCredentials, RegisterPayload } from '@/features/auth/types';
import { apiClient } from '@/lib/axios';
import axios from 'axios';

interface AuthResponse {
  user: AuthUser;
}

const getUser = (data: AuthResponse): AuthUser => {
  if (!data?.user?.id || !data.user.email) {
    throw new Error('The authentication server returned an invalid user response.');
  }

  return data.user;
};

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || error.message || fallback;
  }

  return error instanceof Error ? error.message : fallback;
};

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return getUser(response.data);
  },

  async register(payload: RegisterPayload): Promise<void> {
    await apiClient.post('/auth/register', payload);
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const response = await apiClient.get<AuthResponse>('/auth/me');
      return getUser(response.data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return null;
      }

      throw error;
    }
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },
};

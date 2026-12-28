// third-party
import { appEnv } from '@/config/env';
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: appEnv.apiBaseUrl,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  // Authentication is handled by a server-set HttpOnly cookie.
  withCredentials: true,
});

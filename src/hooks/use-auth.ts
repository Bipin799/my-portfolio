import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// third-party
import type { LoginCredentials } from '@/features/auth/types';
import { authApi, getApiErrorMessage } from '@/services/api/auth-api';
import {
  clearAuthError,
  loginFailure,
  loginStart,
  loginSuccess,
  logout,
  sessionCheckFailure,
  sessionCheckSuccess,
} from '@/store/slices/auth-slice';
import type { AppDispatch, RootState } from '@/store/store';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  const initializeSession = useCallback(async () => {
    try {
      const user = await authApi.getCurrentUser();
      dispatch(sessionCheckSuccess(user));
    } catch (error) {
      dispatch(
        sessionCheckFailure(
          getApiErrorMessage(error, 'Unable to verify your session. Please try again.')
        )
      );
    }
  }, [dispatch]);

  const login = useCallback(
    async (credentials: LoginCredentials): Promise<boolean> => {
      dispatch(loginStart());
      try {
        const user = await authApi.login(credentials);
        dispatch(loginSuccess(user));
        return true;
      } catch (error) {
        dispatch(loginFailure(getApiErrorMessage(error, 'Unable to sign in. Please try again.')));
        return false;
      }
    },
    [dispatch]
  );

  const performLogout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Always clear the local UI session, even if the server logout request fails.
    } finally {
      dispatch(logout());
    }
  }, [dispatch]);

  const clearError = useCallback(() => dispatch(clearAuthError()), [dispatch]);

  return { ...auth, initializeSession, login, performLogout, clearError };
};

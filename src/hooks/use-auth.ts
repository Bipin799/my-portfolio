import { useDispatch, useSelector } from 'react-redux';

// projects-imports
import { authApi } from '../services/api/auth-api';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/slices/auth-slice';
import { RootState, AppDispatch } from '../store/store';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (credentials: Record<string, unknown>) => {
    dispatch(loginStart());
    try {
      const response: { data: { token: string } } = (await authApi.login(credentials)) as {
        data: { token: string };
      };
      localStorage.setItem('token', response.data.token);
      dispatch(loginSuccess({ token: response.data.token }));
    } catch (error: unknown) {
      if (error instanceof Error) {
        dispatch(loginFailure(error.message));
      } else {
        dispatch(loginFailure('An unknown error occurred'));
      }
    }
  };

  const performLogout = () => {
    localStorage.removeItem('token');
    dispatch(logout());
  };

  return { ...auth, login, performLogout };
};

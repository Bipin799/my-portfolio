// third-party
import { configureStore } from '@reduxjs/toolkit';

// projects-imports
import { portfolioApi } from './api/api-slice';
import authReducer from './slices/auth-slice';
import orderReducer from './slices/order-slice';
import userReducer from './slices/user-slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    order: orderReducer,
    [portfolioApi.reducerPath]: portfolioApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(portfolioApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// third-party
import type { AuthUser, LoginCredentials, RegisterPayload } from '@/features/auth/types';
import type { Order, OrderStatus } from '@/features/order/types';
import type { ManagedUser } from '@/services/api/user-api';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface UserSettings {
  emailNotifications: boolean;
  themeMode: 'light' | 'dark';
  colorPreset: 'default' | 'purple' | 'cyan' | 'green' | 'orange' | 'red';
  updatedAt?: string;
}

export interface UpdateSettingsPayload {
  emailNotifications?: boolean;
  themeMode?: 'light' | 'dark';
  colorPreset?: 'default' | 'purple' | 'cyan' | 'green' | 'orange' | 'red';
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface CreateOrderPayload {
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  total: number;
}

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';

export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: fetchBaseQuery({
    baseUrl: apiBaseUrl,
    credentials: 'include',
  }),
  tagTypes: ['Auth', 'Settings', 'Orders', 'Users'],
  endpoints: (builder) => ({
    getMe: builder.query<ApiEnvelope<{ user: AuthUser }>, void>({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
    login: builder.mutation<ApiEnvelope<{ user: AuthUser }>, LoginCredentials>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth', 'Settings', 'Orders', 'Users'],
    }),
    register: builder.mutation<ApiEnvelope<{ user: AuthUser }>, RegisterPayload>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
    logout: builder.mutation<ApiEnvelope<null>, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'Settings', 'Orders', 'Users'],
    }),
    changePassword: builder.mutation<ApiEnvelope<null>, ChangePasswordPayload>({
      query: (body) => ({
        url: '/auth/password',
        method: 'PATCH',
        body,
      }),
    }),
    getSettings: builder.query<ApiEnvelope<{ settings: UserSettings }>, void>({
      query: () => '/settings',
      providesTags: ['Settings'],
    }),
    updateSettings: builder.mutation<
      ApiEnvelope<{ settings: UserSettings }>,
      UpdateSettingsPayload
    >({
      query: (body) => ({
        url: '/settings',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),
    getUsers: builder.query<ApiEnvelope<{ users: ManagedUser[] }>, void>({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    getOrders: builder.query<ApiEnvelope<{ orders: Order[] }>, void>({
      query: () => '/orders',
      providesTags: ['Orders'],
    }),
    createOrder: builder.mutation<ApiEnvelope<{ order: Order }>, CreateOrderPayload>({
      query: (body) => ({
        url: '/orders',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Orders'],
    }),
    updateOrderStatus: builder.mutation<
      ApiEnvelope<{ order: Order }>,
      { id: string; status: OrderStatus }
    >({
      query: ({ id, status }) => ({
        url: `/orders/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Orders'],
    }),
    deleteOrder: builder.mutation<ApiEnvelope<null>, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Orders'],
    }),
  }),
});

export const {
  useGetMeQuery,
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useChangePasswordMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useGetUsersQuery,
  useGetOrdersQuery,
  useCreateOrderMutation,
  useUpdateOrderStatusMutation,
  useDeleteOrderMutation,
} = portfolioApi;

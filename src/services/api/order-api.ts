// third-party
import type { Order } from '@/features/order/types';
import { apiClient } from '@/lib/axios';

interface OrdersResponse {
  orders: Order[];
}

export const orderApi = {
  async getOrders(): Promise<Order[]> {
    const response = await apiClient.get<OrdersResponse | Order[]>('/orders');
    const orders = Array.isArray(response.data) ? response.data : response.data.orders;

    if (!Array.isArray(orders)) {
      throw new Error('The orders API returned an invalid response.');
    }

    return orders;
  },
};

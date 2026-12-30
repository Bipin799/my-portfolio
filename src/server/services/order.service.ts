// projects-imports
import { notFound } from '../lib/errors';
import { orderRepository } from '../repositories/order.repository';
import type { CreateOrderInput, UpdateOrderStatusInput } from '../validators/order.validator';

export const orderService = {
  async listOrders() {
    const orders = await orderRepository.findAll();
    return orders.map((order) => ({
      ...order,
      date: order.date.toISOString(),
    }));
  },

  async createOrder(input: CreateOrderInput, userId?: string) {
    const order = await orderRepository.create({
      customerName: input.customerName ?? '',
      customerEmail: input.customerEmail ?? '',
      status: input.status ?? 'Pending',
      total: input.total ?? 0,
      userId,
    });
    return {
      ...order,
      date: order.date.toISOString(),
    };
  },

  async updateOrderStatus(id: string, input: UpdateOrderStatusInput) {
    const existing = await orderRepository.findById(id);
    if (!existing) {
      throw notFound('Order not found.');
    }

    const updated = await orderRepository.updateStatus(id, input.status);
    return {
      ...updated,
      date: updated.date.toISOString(),
    };
  },

  async deleteOrder(id: string) {
    const existing = await orderRepository.findById(id);
    if (!existing) {
      throw notFound('Order not found.');
    }

    await orderRepository.deleteById(id);
  },
};

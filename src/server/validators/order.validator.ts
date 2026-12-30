// third-party
import { z } from 'zod';

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().email().toLowerCase(),
  status: z.enum(['Pending', 'Processing', 'Completed', 'Cancelled']).default('Pending'),
  total: z.number().nonnegative(),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['Pending', 'Processing', 'Completed', 'Cancelled']),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;

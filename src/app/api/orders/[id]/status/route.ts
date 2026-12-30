// third-party
import { requireRole } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { orderService } from '@/server/services/order.service';
import { updateOrderStatusSchema } from '@/server/validators/order.validator';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    await requireRole('ADMIN', 'USER');
    const { id } = await context.params;
    const body = await request.json();
    const input = updateOrderStatusSchema.parse(body);
    const order = await orderService.updateOrderStatus(id, input);

    return jsonSuccess({ order }, { message: 'Order status updated.', extra: { order } });
  } catch (error) {
    return handleRouteError(error);
  }
}

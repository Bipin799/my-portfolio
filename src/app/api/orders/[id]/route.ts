// third-party
import { requireRole } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { orderService } from '@/server/services/order.service';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await requireRole('ADMIN');
    const { id } = await context.params;
    await orderService.deleteOrder(id);

    return jsonSuccess(null, { message: 'Order deleted successfully.' });
  } catch (error) {
    return handleRouteError(error);
  }
}

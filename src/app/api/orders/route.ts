// third-party
import { requireAuth } from '@/server/lib/auth';
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { orderService } from '@/server/services/order.service';
import { createOrderSchema } from '@/server/validators/order.validator';

export async function GET() {
  try {
    await requireAuth();
    const orders = await orderService.listOrders();

    return jsonSuccess({ orders }, { extra: { orders } });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAuth();
    const body = await request.json();
    const input = createOrderSchema.parse(body);
    const order = await orderService.createOrder(input, session.sub);

    return jsonSuccess(
      { order },
      { status: 201, message: 'Order created successfully.', extra: { order } }
    );
  } catch (error) {
    return handleRouteError(error);
  }
}

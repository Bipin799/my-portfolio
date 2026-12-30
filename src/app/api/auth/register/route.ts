// third-party
import { handleRouteError, jsonSuccess } from '@/server/lib/response';
import { authService } from '@/server/services/auth.service';
import { registerSchema } from '@/server/validators/auth.validator';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = registerSchema.parse(body);
    const { user } = await authService.register(input);

    return jsonSuccess(
      { user },
      { status: 201, message: 'Account created successfully.', extra: { user } }
    );
  } catch (error) {
    return handleRouteError(error);
  }
}

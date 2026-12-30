// third-party
import { jsonSuccess } from '@/server/lib/response';

export async function GET() {
  return jsonSuccess({ status: 'ok', timestamp: new Date().toISOString() });
}

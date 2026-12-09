import { getPool } from '@/lib/mysql';
import { readSession } from '@/lib/auth';
import { reviewOptions } from '@/lib/order-feedback';
import type { OrderSummary } from '@/lib/order-status';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body?.code || '').trim().toUpperCase();
    const email = String(body?.email || '').trim().toLowerCase();
    if (!/^[A-Z0-9-]{8,48}$/.test(code) || !email || email.length > 254) {
      return Response.json({ error: 'Vui lòng nhập mã đơn và email đã dùng khi đặt hàng.' }, { status: 400 });
    }
    const [rows] = await getPool().execute(
      "SELECT id,user_id,items,order_code,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,status,payment_method FROM orders WHERE order_code=? AND customer_email=? LIMIT 1",
      [code, email],
    );
    const found = (rows as (OrderSummary & {id: number; user_id: number | null; items: unknown})[])[0];
    if (!found) return Response.json({ error: 'Không tìm thấy đơn khớp với thông tin này.' }, { status: 404 });
    const { id, user_id, items, ...order } = found;
    const user = user_id == null ? null : await readSession();
    const products = order.status === 'completed' && (user_id == null || user?.id === Number(user_id))
      ? await reviewOptions(id, items) : [];
    return Response.json({ order, reviewProducts: products }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('Order lookup failed', error);
    return Response.json({ error: 'Chưa tra cứu được đơn hàng. Mời bạn thử lại.' }, { status: 500 });
  }
}

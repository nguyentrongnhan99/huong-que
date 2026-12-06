import { getPool } from '@/lib/mysql';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body?.code || '').trim().toUpperCase();
    const email = String(body?.email || '').trim().toLowerCase();
    if (!/^[A-Z0-9-]{8,48}$/.test(code) || !email || email.length > 254) {
      return Response.json({ error: 'Vui lòng nhập mã đơn và email đã dùng khi đặt hàng.' }, { status: 400 });
    }
    const [rows] = await getPool().execute(
      "SELECT order_code,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,status,payment_method FROM orders WHERE order_code=? AND customer_email=? LIMIT 1",
      [code, email],
    );
    const order = (rows as unknown[])[0];
    if (!order) return Response.json({ error: 'Không tìm thấy đơn khớp với thông tin này.' }, { status: 404 });
    return Response.json({ order }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('Order lookup failed', error);
    return Response.json({ error: 'Chưa tra cứu được đơn hàng. Mời bạn thử lại.' }, { status: 500 });
  }
}

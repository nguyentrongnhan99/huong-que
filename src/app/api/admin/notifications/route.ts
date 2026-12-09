import type { RowDataPacket } from 'mysql2/promise';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { ensureOrderFeedbackTables } from '@/lib/order-feedback';

export async function GET() {
  if (!(await readSession())?.isAdmin) return Response.json({ ok: false }, { status: 403 });
  try {
    await ensureOrderFeedbackTables();
    const pool = getPool();
    const [[count], [items]] = await Promise.all([
      pool.query<(RowDataPacket & { total: number })[]>('SELECT COUNT(*) AS total FROM order_notifications WHERE read_at IS NULL'),
      pool.query('SELECT order_code,created_at FROM order_notifications WHERE read_at IS NULL ORDER BY created_at DESC,order_code DESC LIMIT 20'),
    ]);
    return Response.json({ count: Number(count[0]?.total ?? 0), items }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await readSession())?.isAdmin) return Response.json({ ok: false }, { status: 403 });
  const body = await request.json().catch(() => null);
  const orderCode = body?.orderCode;
  if (typeof orderCode !== 'string' || !/^MH-[A-F0-9]{28}$/.test(orderCode)) {
    return Response.json({ ok: false }, { status: 400 });
  }
  try {
    await ensureOrderFeedbackTables();
    await getPool().execute('UPDATE order_notifications SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE order_code=?', [orderCode]);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}

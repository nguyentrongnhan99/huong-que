import type { RowDataPacket } from 'mysql2/promise';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { getProduct } from '@/lib/mien-huong';
import { ensureOrderFeedbackTables, reviewProducts } from '@/lib/order-feedback';

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  if (!getProduct(slug)) return Response.json({ error: 'Không tìm thấy nến.' }, { status: 404 });
  try {
    await ensureOrderFeedbackTables();
    const [reviews] = await getPool().execute(
      `SELECT rating,comment,created_at FROM (
        SELECT r.rating,r.comment,r.created_at FROM verified_product_reviews r
        INNER JOIN orders o ON o.id=r.order_id WHERE r.product_slug=? AND o.status='completed'
        UNION ALL
        SELECT r.rating,r.comment,r.created_at FROM product_reviews r
        WHERE r.product_slug=? AND EXISTS (
          SELECT 1 FROM orders o WHERE o.user_id=r.user_id AND o.status='completed'
          AND JSON_CONTAINS(o.items, JSON_ARRAY(JSON_OBJECT('selection', JSON_OBJECT('kind','signature','slug',?))))
        ) AND NOT EXISTS (
          SELECT 1 FROM verified_product_reviews v INNER JOIN orders o ON o.id=v.order_id
          WHERE o.user_id=r.user_id AND o.status='completed' AND v.product_slug=r.product_slug
        )
      ) verified ORDER BY created_at DESC LIMIT 50`, [slug, slug, slug],
    );
    return Response.json({ reviews }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Chưa tải được đánh giá.' }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: Context) {
  const { slug } = await params;
  if (!getProduct(slug)) return Response.json({ error: 'Không tìm thấy nến.' }, { status: 404 });
  const body = await request.json().catch(() => null);
  const rating = body?.rating;
  const comment = typeof body?.comment === 'string' ? body.comment.trim() : '';
  const code = typeof body?.orderCode === 'string' ? body.orderCode.trim().toUpperCase() : '';
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !comment || comment.length > 600 || !/^[A-Z0-9-]{8,48}$/.test(code)) {
    return Response.json({ error: 'Hãy chọn đơn hàng, số sao và viết nhận xét từ 1 đến 600 ký tự.' }, { status: 400 });
  }

  try {
    const user = await readSession();
    await ensureOrderFeedbackTables();
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      const [rows] = await connection.execute<(RowDataPacket & {
        id: number; user_id: number | null; customer_email: string; items: unknown; status: string;
      })[]>('SELECT id,user_id,customer_email,items,status FROM orders WHERE order_code=? FOR UPDATE', [code]);
      const order = rows[0];
      const ownsOrder = order && (order.user_id == null
        ? email.length > 0 && order.customer_email.toLowerCase() === email
        : user?.id === Number(order.user_id));
      if (!ownsOrder || order.status !== 'completed' || !reviewProducts(order.items).some(product => product.slug === slug)) {
        await connection.rollback();
        return Response.json({ error: 'Chỉ người mua mới có thể đánh giá sản phẩm trong đơn đã giao.' }, { status: 403 });
      }
      await connection.execute('INSERT INTO verified_product_reviews (order_id,product_slug,rating,comment) VALUES (?,?,?,?)',
        [order.id, slug, rating, comment]);
      await connection.commit();
      return Response.json({ ok: true }, { status: 201 });
    } catch (error) {
      await connection.rollback();
      if ((error as { code?: string }).code === 'ER_DUP_ENTRY') {
        return Response.json({ error: 'Bạn đã đánh giá sản phẩm này trong đơn hàng.' }, { status: 409 });
      }
      throw error;
    } finally {
      connection.release();
    }
  } catch {
    return Response.json({ error: 'Chưa lưu được đánh giá. Mời bạn thử lại.' }, { status: 500 });
  }
}

import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { getProduct } from '@/lib/mien-huong';

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  if (!getProduct(slug)) return Response.json({ error: 'Không tìm thấy nến.' }, { status: 404 });
  try {
    const [reviews] = await getPool().execute(
      'SELECT rating,comment,created_at FROM product_reviews WHERE product_slug=? ORDER BY created_at DESC LIMIT 50',
      [slug],
    );
    return Response.json({ reviews }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Chưa tải được đánh giá.' }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: Context) {
  const user = await readSession();
  if (!user) return Response.json({ error: 'Bạn cần đăng nhập để gửi đánh giá.' }, { status: 401 });
  const { slug } = await params;
  if (!getProduct(slug)) return Response.json({ error: 'Không tìm thấy nến.' }, { status: 404 });

  try {
    const body = await request.json();
    const rating = body?.rating;
    const comment = typeof body?.comment === 'string' ? body.comment.trim() : '';
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !comment || comment.length > 600) {
      return Response.json({ error: 'Hãy chọn số sao và viết nhận xét từ 1 đến 600 ký tự.' }, { status: 400 });
    }
    await getPool().execute(
      'INSERT INTO product_reviews (product_slug,user_id,rating,comment) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE rating=VALUES(rating),comment=VALUES(comment),created_at=CURRENT_TIMESTAMP',
      [slug, user.id, rating, comment],
    );
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Could not save review', error);
    return Response.json({ error: 'Chưa lưu được đánh giá. Mời bạn thử lại.' }, { status: 500 });
  }
}

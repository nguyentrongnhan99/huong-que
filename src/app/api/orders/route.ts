import { createHash, createHmac } from 'node:crypto';
import type { Pool, PoolConnection, RowDataPacket } from 'mysql2/promise';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { canonicalItem } from '@/lib/order-items';
import { formatDeliveryDate, getShipping, localDeliveryDate } from '@/lib/pricing';
import { discoveryVoucher, getDemoPaymentMethod, type CheckoutQuote } from '@/lib/demo-checkout';
import { ensureCheckoutLocks } from '@/lib/demo-storage';
import type { CartItem } from '@/lib/cart';

type StoredLine = CartItem & { orderShipping?: CheckoutQuote['shipping']; orderDiscount?: number };
type StoredOrder = RowDataPacket & { items: StoredLine[] | string; total_amount: number; delivery_date: string; payment_method: string };

class CheckoutError extends Error {
  constructor(message: string, readonly field?: string, readonly status = 400) { super(message); }
}

function decodeLines(items: StoredOrder['items']): StoredLine[] {
  return typeof items === 'string' ? JSON.parse(items) : items;
}

async function readOrder(db: Pool | PoolConnection, orderCode: string) {
  const [rows] = await db.execute<StoredOrder[]>(
    "SELECT items,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,payment_method FROM orders WHERE order_code=? LIMIT 1",
    [orderCode],
  );
  return rows[0];
}

function receipt(orderCode: string, order: StoredOrder) {
  const lines = decodeLines(order.items);
  const discount = lines[0]?.orderDiscount ?? 0;
  return {
    orderCode, subtotal: lines.reduce((sum,item) => sum + item.price * item.quantity, 0),
    totalAmount: Number(order.total_amount), deliveryDate: order.delivery_date, paymentMethod: order.payment_method,
    shipping: lines[0]?.orderShipping, discount, voucherCode: discount ? discoveryVoucher.code : undefined,
    lines: lines.map((item,index) => ({ name: item.name, quantity: item.quantity, price: item.price, detail: item.detail,
      kitId: item.selection?.kind === 'discovery' ? orderCode + '.' + index : null })),
  };
}

function isFullSize(item: CartItem) {
  return item.selection?.kind === 'signature' || item.selection?.kind === 'studio';
}

async function quoteOrder(db: Pool | PoolConnection, items: CartItem[], email: string, shipping: CheckoutQuote['shipping'], voucher: string): Promise<CheckoutQuote> {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  if (voucher) {
    if (voucher !== discoveryVoucher.code) throw new CheckoutError('Mã ưu đãi không hợp lệ.', 'voucher');
    if (!items.some(isFullSize)) throw new CheckoutError('Mã ưu đãi dành cho đơn có nến 180 g.', 'voucher');
    const [rows] = await db.execute<(RowDataPacket & Pick<StoredOrder, 'items'>)[]>(
      "SELECT items FROM orders WHERE customer_email=? AND status IN ('paid','processing','shipped','completed')", [email],
    );
    const previous = rows.flatMap(row => decodeLines(row.items));
    if (!previous.some(item => item.selection?.kind === 'discovery')) {
      throw new CheckoutError('Hãy dùng email đã đặt bộ thử Chạm Hương để áp dụng mã.', 'voucher');
    }
    if (previous.some(isFullSize)) throw new CheckoutError('Mã chỉ áp dụng cho đơn nến 180 g đầu tiên.', 'voucher');
    discount = discoveryVoucher.amount;
  }
  return { subtotal, shipping, discount, totalAmount: subtotal + shipping.fee - discount };
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') throw new CheckoutError('Yêu cầu đặt hàng không hợp lệ.');
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const address = String(body.address || '').trim();
    const deliveryDate = String(body.deliveryDate || '');
    const note = String(body.note || '').trim().slice(0, 300);
    const requestId = String(body.requestId || '');
    const ship = getShipping(String(body.shipping || 'standard'));
    if (!ship) throw new CheckoutError('Phương thức giao không hợp lệ.', 'shipping');
    const validation = {
      name: name.length >= 2 && name.length <= 120,
      email: email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      phone: /^[+\d(). -]{8,40}$/.test(phone) && phone.replace(/\D/g, '').length >= 8,
      address: address.length >= 8 && address.length <= 500,
    };
    const field = Object.entries(validation).find(([, valid]) => !valid)?.[0];
    if (field) throw new CheckoutError('Vui lòng kiểm tra lại thông tin nhận hàng.', field);

    const date = new Date(deliveryDate + 'T00:00:00+07:00');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate) || !Number.isFinite(date.getTime()) ||
        formatDeliveryDate(date) !== deliveryDate || deliveryDate < localDeliveryDate()) {
      throw new CheckoutError('Ngày nhận mong muốn không hợp lệ.', 'deliveryDate');
    }
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50) {
      throw new CheckoutError('Giỏ hàng trống hoặc có quá nhiều sản phẩm khác nhau.');
    }

    const method = getDemoPaymentMethod(String(body.method ?? ''));
    const voucher = String(body.voucher ?? '').trim().toUpperCase();
    const items = body.items.map(canonicalItem) as CartItem[];
    const pool = getPool();
    const shipping = { name: ship.name, fee: ship.fee };
    if (body.action === 'review') return Response.json({ quote: await quoteOrder(pool, items, email, shipping, voucher) });

    if (body.action !== 'pay' || !method || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/.test(requestId)) {
      throw new CheckoutError('Vui lòng kiểm tra lại phương thức thanh toán.');
    }
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 32) throw new Error('Missing session secret');
    const orderCode = 'MH-' + createHmac('sha256', secret).update(email).update(':').update(requestId).digest('hex').slice(0, 28).toUpperCase();
    const existing = await readOrder(pool, orderCode);
    if (existing) return Response.json(receipt(orderCode, existing));

    if (body.outcome === 'cancel') return Response.json({ state: 'cancelled', error: 'Bạn đã hủy thanh toán thử nghiệm. Giỏ hàng vẫn được lưu.' });
    if (body.outcome === 'fail') return Response.json({ state: 'failed', error: 'Thanh toán thử nghiệm chưa thành công. Bạn có thể thử lại hoặc đổi phương thức.' }, { status: 402 });
    if (body.outcome !== 'success') throw new CheckoutError('Kết quả thanh toán thử nghiệm không hợp lệ.');

    for (const item of items) {
      const choice = item.selection;
      if (choice?.kind !== 'studio' || !choice.qrId) continue;
      const [rows] = await pool.execute('SELECT candle_name,message,shared_story,voice_id FROM memory_messages WHERE id=?', [choice.qrId]);
      const message = (rows as { candle_name: string; message: string; shared_story: string; voice_id: string | null }[])[0];
      if (!message || message.candle_name !== choice.name || message.message !== (choice.qrVoiceOnly ? '' : choice.message || '') ||
          message.shared_story !== (choice.shareStory ? choice.story : '') || message.voice_id !== (choice.voiceId || null)) {
        throw new CheckoutError('Mã QR không còn khớp với thiết kế. Vui lòng kiểm tra lại món nến trong giỏ.');
      }
    }

    const session = await readSession();
    await ensureCheckoutLocks();
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const customerKey = createHash('sha256').update(email).digest('hex');
      await connection.execute('INSERT INTO demo_checkout_locks (customer_key) VALUES (?) ON DUPLICATE KEY UPDATE customer_key=customer_key', [customerKey]);
      await connection.execute('SELECT customer_key FROM demo_checkout_locks WHERE customer_key=? FOR UPDATE', [customerKey]);
      const repeated = await readOrder(connection, orderCode);
      if (repeated) {
        await connection.commit();
        return Response.json(receipt(orderCode, repeated));
      }
      const quote = await quoteOrder(connection, items, email, shipping, voucher);
      if (body.expectedTotal !== quote.totalAmount) {
        throw new CheckoutError('Số tiền đã thay đổi. Vui lòng kiểm tra lại đơn trước khi thanh toán.', undefined, 409);
      }
      const storedItems: StoredLine[] = items.map((item,index) => index === 0
        ? { ...item, orderShipping: shipping, orderDiscount: quote.discount } : item);
      await connection.execute(
        'INSERT INTO orders (order_code,user_id,customer_name,customer_email,customer_phone,shipping_address,delivery_date,gift_wrap,note,items,total_amount,status,payment_method) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)',
        [orderCode, session?.id ?? null, name, email, phone, address, deliveryDate, 0, note, JSON.stringify(storedItems), quote.totalAmount, 'paid', method.name],
      );
      const created = await readOrder(connection, orderCode);
      if (!created) throw new Error('Order not available in transaction');
      await connection.commit();
      return Response.json(receipt(orderCode, created), { status: 201 });
    } catch (error) {
      await connection.rollback();
      // A concurrent retry can win the insert on a distributed SQL writer.
      const repeated = await readOrder(connection, orderCode);
      if (repeated) return Response.json(receipt(orderCode, repeated));
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    if (error instanceof CheckoutError) return Response.json({ error: error.message, field: error.field }, { status: error.status });
    if (error instanceof Error && error.message === 'OLD_CART') {
      return Response.json({ error: 'Giỏ có sản phẩm từ bản Hương Quê cũ. Hãy chọn lại sản phẩm tương ứng trong cửa hàng Miên Hương.' }, { status: 409 });
    }
    if (error instanceof Error && error.message === 'INVALID_CART') {
      return Response.json({ error: 'Có lựa chọn trong giỏ không còn hợp lệ. Hãy kiểm tra lại sản phẩm.' }, { status: 400 });
    }
    console.error('Order creation failed', error instanceof Error ? error.name : 'Unknown error');
    return Response.json({ error: 'Chưa thể lưu đơn. Mời bạn thử lại.' }, { status: 500 });
  }
}

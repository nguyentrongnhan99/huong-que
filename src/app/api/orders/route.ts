import { createHmac } from 'node:crypto';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { canonicalItem } from '@/lib/order-items';
import { formatDeliveryDate, getShipping, localDeliveryDate } from '@/lib/pricing';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') return Response.json({ error: 'Yêu cầu đặt hàng không hợp lệ.' }, { status: 400 });
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const address = String(body.address || '').trim();
    const deliveryDate = String(body.deliveryDate || '');
    const note = String(body.note || '').trim().slice(0, 300);
    const requestId = String(body.requestId || '');
    const ship = getShipping(String(body.shipping || 'standard'));
    if (!ship) return Response.json({error:'Phương thức giao không hợp lệ.',field:'shipping'},{status:400});
    const validation = {
      name: name.length >= 2 && name.length <= 120,
      email: email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      phone: /^[+\d(). -]{8,40}$/.test(phone) && phone.replace(/\D/g, '').length >= 8,
      address: address.length >= 8 && address.length <= 500,
    };
    const field = Object.entries(validation).find(([,valid]) => !valid)?.[0];
    if (field || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/.test(requestId)) {
      return Response.json({ error: 'Vui lòng kiểm tra lại thông tin nhận hàng.',field }, { status: 400 });
    }

    const date = new Date(deliveryDate + 'T00:00:00+07:00');
    const today = localDeliveryDate();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate) || Number.isNaN(date.getTime()) ||
      formatDeliveryDate(date) !== deliveryDate || deliveryDate < today) {
      return Response.json({ error: 'Ngày nhận mong muốn không hợp lệ.',field:'deliveryDate' }, { status: 400 });
    }
    if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50) {
      return Response.json({ error: 'Giỏ hàng trống hoặc có quá nhiều sản phẩm khác nhau.' }, { status: 400 });
    }

    const items = body.items.map(canonicalItem) as ReturnType<typeof canonicalItem>[];
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0) + ship.fee;
    const storedItems=items.map((item,index)=>index===0?{...item,orderShipping:{name:ship.name,fee:ship.fee}}:item);
    const session = await readSession();
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 32) throw new Error('Missing session secret');
    const orderCode = 'MH-' + createHmac('sha256', secret).update(email).update(':').update(requestId).digest('hex').slice(0, 28).toUpperCase();
    const pool = getPool();
    for (const item of items) {
      const choice = item.selection;
      if (choice?.kind !== 'studio' || !choice.qrId) continue;
      const [rows] = await pool.execute('SELECT candle_name,message,shared_story,voice_id FROM memory_messages WHERE id=?', [choice.qrId]);
      const message = (rows as { candle_name: string; message: string; shared_story: string; voice_id: string | null }[])[0];
      if (!message || message.candle_name !== choice.name || message.message !== (choice.qrVoiceOnly ? '' : choice.message || '') ||
        message.shared_story !== (choice.shareStory ? choice.story : '') || message.voice_id !== (choice.voiceId || null)) {
        return Response.json({ error: 'Mã QR không còn khớp với thiết kế. Vui lòng kiểm tra lại món nến trong giỏ.' }, { status: 400 });
      }
    }
    try {
      await pool.execute(
        'INSERT INTO orders (order_code,user_id,customer_name,customer_email,customer_phone,shipping_address,delivery_date,gift_wrap,note,items,total_amount,status,payment_method) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)',
        [orderCode, session?.id ?? null, name, email, phone, address, deliveryDate, 0, note, JSON.stringify(storedItems), total, 'paid', 'Mô phỏng'],
      );
    } catch (error) {
      if ((error as { code?: string }).code !== 'ER_DUP_ENTRY') throw error;
    }
    const [rows] = await pool.execute("SELECT items,total_amount, DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date FROM orders WHERE order_code=? LIMIT 1", [orderCode]);
    const stored = (rows as { items: (typeof storedItems) | string; total_amount: number; delivery_date: string }[])[0];
    const lines:typeof storedItems=typeof stored.items==='string'?JSON.parse(stored.items):stored.items;
    return Response.json({orderCode,totalAmount:Number(stored.total_amount),deliveryDate:stored.delivery_date,
      shipping:'orderShipping' in lines[0] ? lines[0].orderShipping : undefined,
      lines:lines.map((item,index)=>({name:item.name,quantity:item.quantity,price:item.price,detail:item.detail,
        kitId:item.selection?.kind==='discovery'?orderCode+'.'+index:null})),
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'OLD_CART') {
      return Response.json({ error: 'Giỏ có sản phẩm từ bản Hương Quê cũ. Hãy chọn lại sản phẩm tương ứng trong cửa hàng Miên Hương.' }, { status: 409 });
    }
    if (error instanceof Error && error.message === 'INVALID_CART') {
      return Response.json({ error: 'Có lựa chọn trong giỏ không còn hợp lệ. Hãy kiểm tra lại sản phẩm.' }, { status: 400 });
    }
    console.error('Order creation failed', error);
    return Response.json({ error: 'Chưa thể lưu đơn. Mời bạn thử lại.' }, { status: 500 });
  }
}

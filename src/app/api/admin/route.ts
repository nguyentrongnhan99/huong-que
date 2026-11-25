import { NextResponse } from 'next/server';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';

export async function GET(){const user=await readSession();if(!user)return NextResponse.json({error:'Hãy đăng nhập để xem trang quản trị.'},{status:401});if(!user.isAdmin)return NextResponse.json({error:'Tài khoản này chưa được cấp quyền quản trị. Hãy đăng ký bằng email có trong ADMIN_EMAILS.'},{status:403});try{const pool=getPool();const [users]=await pool.query('SELECT id,full_name,email,created_at,last_login_at FROM users ORDER BY created_at DESC LIMIT 200');const [orders]=await pool.query("SELECT id,order_code,customer_name,customer_email,customer_phone,shipping_address,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,items,total_amount,status,created_at FROM orders ORDER BY created_at DESC LIMIT 100");const [subscriptions]=await pool.query('SELECT id,email,created_at FROM subscriptions ORDER BY created_at DESC LIMIT 200');return NextResponse.json({users,orders,subscriptions})}catch(error){console.error('Admin API error:',error);return NextResponse.json({error:'Không truy xuất được dữ liệu. Kiểm tra MySQL và các bảng trong database.'},{status:500})}}

export async function PATCH(request: Request) {
  const user = await readSession();
  if (!user?.isAdmin) return NextResponse.json({ error: 'Bạn chưa có quyền quản trị.' }, { status: 403 });
  try {
    const { id, status } = await request.json();
    if (!Number.isSafeInteger(id) || id < 1 || !['paid', 'processing', 'shipped', 'completed', 'cancelled'].includes(status)) {
      return NextResponse.json({ error: 'Trạng thái hoặc mã đơn không hợp lệ.' }, { status: 400 });
    }
    const [result] = await getPool().execute('UPDATE orders SET status=? WHERE id=?', [status, id]);
    if (!(result as { affectedRows: number }).affectedRows) return NextResponse.json({ error: 'Không tìm thấy đơn.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Could not update order status', error);
    return NextResponse.json({ error: 'Chưa lưu được trạng thái đơn.' }, { status: 500 });
  }
}

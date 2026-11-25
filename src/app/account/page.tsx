import type { Metadata } from 'next';
import Link from 'next/link';
import { AccountLogout } from '@/components/account-logout';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { formatPrice } from '@/lib/data';
import { orderStatus, type OrderSummary } from '@/lib/order-status';

export const metadata: Metadata = { title: 'Tài khoản của bạn', robots: { index: false } };

export default async function Account() {
  const user = await readSession();
  let orders: OrderSummary[] = [];
  let loadFailed = false;
  if (user) {
    try {
      const [rows] = await getPool().execute(
        "SELECT order_code,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,status FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 50",
        [user.id],
      );
      orders = rows as OrderSummary[];
    } catch {
      loadFailed = true;
    }
  }
  return (
    <>
      <section className="page-hero"><h1>{user ? 'Chào ' + user.name : 'Tài khoản của bạn'}</h1><p>Xem lại đơn hàng và những mùi hương bạn đã lưu.</p></section>
      <section className="container section commerce-narrow">
        <div className="commerce-panel">
          {!user && <div className="commerce-actions"><Link href="/auth/login" className="btn">Đăng nhập</Link><Link href="/auth/register" className="text-link">Tạo tài khoản</Link></div>}
          <div className="commerce-actions"><Link href="/wishlist" className="text-link">Mùi hương đã lưu</Link><Link href="/orders/track" className="text-link">Tra cứu bằng mã đơn</Link><Link href="/customize" className="text-link">Mở thiết kế đã lưu</Link>{user?.isAdmin && <Link href="/admin" className="text-link">Quản trị</Link>}{user && <AccountLogout />}</div>
          {user && <div><h2>Đơn hàng gần đây</h2>{loadFailed ? <p>Chưa tải được lịch sử đơn.</p> : !orders.length ? <p>Bạn chưa đặt đơn nào bằng tài khoản này.</p> : orders.map(order => <div className="summary-line" key={order.order_code}><Link className="text-link" href={'/orders/track?code=' + order.order_code}>{order.order_code}</Link><span>{orderStatus[order.status] || order.status}</span><strong>{formatPrice(Number(order.total_amount))}</strong></div>)}</div>}
        </div>
      </section>
    </>
  );
}

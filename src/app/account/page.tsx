import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, LayoutDashboard, PackageSearch, Sparkles } from 'lucide-react';
import { AccountAvatar } from '@/components/account-avatar';
import { AccountLogout } from '@/components/account-logout';
import styles from '@/components/account.module.css';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { formatPrice } from '@/lib/data';
import { orderStatus, type OrderSummary } from '@/lib/order-status';
import { qrPaymentMethod } from '@/lib/demo-checkout';

export const metadata: Metadata = { title: 'Tài khoản của tôi', robots: { index: false } };

export default async function Account() {
  const user = await readSession();
  let orders: OrderSummary[] = [];
  let loadFailed = false;
  if (user) {
    try {
      const [rows] = await getPool().execute(
        "SELECT order_code,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,status,payment_method FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 50",
        [user.id],
      );
      orders = rows as OrderSummary[];
    } catch {
      loadFailed = true;
    }
  }

  return <section className={styles.accountPage} aria-labelledby="account-title">
    <div className={styles.accountProfile}>
      {user && <AccountAvatar name={user.name} email={user.email} />}
      <div>
        <h1 id="account-title">Tài khoản của tôi</h1>
        {user ? <><strong>{user.name || user.email}</strong><p>{user.email}</p></>
          : <p>Đăng nhập để xem lịch sử đơn hàng của bạn.</p>}
      </div>
      {user ? <AccountLogout className={`option ${styles.profileLogout}`} /> : <div className={styles.guestActions}>
        <Link href="/auth/login" className="btn">Đăng nhập</Link>
        <Link href="/auth/register" className="text-link">Tạo tài khoản</Link>
      </div>}
    </div>
    <nav className={styles.shortcuts} aria-label="Lối tắt tài khoản">
      <Link href="/orders/track"><PackageSearch size={20} aria-hidden="true" />Tra cứu đơn hàng<ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link href="/studio"><Sparkles size={20} aria-hidden="true" />Mở thiết kế đã lưu<ArrowUpRight size={16} aria-hidden="true" /></Link>
      {user?.isAdmin && <Link href="/admin"><LayoutDashboard size={20} aria-hidden="true" />Quản trị<ArrowUpRight size={16} aria-hidden="true" /></Link>}
    </nav>
    {user && <section className={styles.history} aria-labelledby="order-history">
      <h2 id="order-history">Đơn hàng gần đây</h2>
      {loadFailed ? <p role="status">Chưa tải được lịch sử đơn. Bạn có thể tra cứu bằng mã đơn.</p>
        : !orders.length ? <div className={styles.historyEmpty}>
          <p>Bạn chưa đặt đơn nào bằng tài khoản này.</p><Link href="/collections" className="text-link">Khám phá các bộ sưu tập</Link>
        </div> : <ul className={styles.historyList}>
          {orders.map(order => <li key={order.order_code}>
            <div>
              <Link href={'/orders/track?code=' + encodeURIComponent(order.order_code)} className="text-link">{order.order_code}</Link>
              <p>Ngày muốn nhận {order.delivery_date.split('-').reverse().join('/')}</p>
            </div>
            <span>{order.payment_method === qrPaymentMethod && order.status === 'processing' ? 'Đã tiếp nhận' : orderStatus[order.status] || order.status}</span>
            <strong>{formatPrice(Number(order.total_amount))}</strong>
          </li>)}
        </ul>}
    </section>}
  </section>;
}

import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ArrowUpRight, LayoutDashboard, PackageSearch, Sparkles } from 'lucide-react';
import { AccountAvatar } from '@/components/account-avatar';
import { AccountLogout } from '@/components/account-logout';
import styles from '@/components/account.module.css';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';
import { formatPrice } from '@/lib/data';
import { orderStatus, type OrderSummary } from '@/lib/order-status';
import { qrPaymentMethod } from '@/lib/demo-checkout';
import { OrderReviews } from '@/components/order-reviews';
import { reviewOptions } from '@/lib/order-feedback';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Tài khoản của tôi'), robots: { index: false } };
}

export default async function Account() {
  const t = await serverText();
  const user = await readSession();
  let orders: (OrderSummary & { products: Awaited<ReturnType<typeof reviewOptions>> })[] = [];
  let loadFailed = false;
  if (user) {
    try {
      const [rows] = await getPool().execute(
        "SELECT id,items,order_code,total_amount,DATE_FORMAT(delivery_date,'%Y-%m-%d') AS delivery_date,status,payment_method FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 50",
        [user.id],
      );
      orders = await Promise.all((rows as (OrderSummary & { id: number; items: unknown })[]).map(async ({ id, items, ...order }) => ({
        ...order, products: order.status === 'completed' ? await reviewOptions(id, items).catch(() => []) : [],
      })));
    } catch {
      loadFailed = true;
    }
  }

  return <section className={styles.accountPage} aria-labelledby="account-title">
    <div className={styles.accountProfile}>
      {user && <AccountAvatar name={user.name} email={user.email} />}
      <div>
        <h1 id="account-title">{t("Tài khoản của tôi")}</h1>
        {user ? <><strong>{user.name || user.email}</strong><p>{user.email}</p></>
          : <p>{t("Đăng nhập để xem lịch sử đơn hàng của bạn.")}</p>}
      </div>
      {user ? <AccountLogout className={`option ${styles.profileLogout}`} /> : <div className={styles.guestActions}>
        <Link href="/auth/login" className="btn">{t("Đăng nhập")}</Link>
        <Link href="/auth/register" className="text-link">{t("Tạo tài khoản")}</Link>
      </div>}
    </div>
    <nav className={styles.shortcuts} aria-label={t("Lối tắt tài khoản")}>
      <Link href="/orders/track"><PackageSearch size={20} aria-hidden="true" />{t("Tra cứu đơn hàng")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link href="/studio"><Sparkles size={20} aria-hidden="true" />{t("Mở thiết kế đã lưu")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      {user?.isAdmin && <Link href="/admin"><LayoutDashboard size={20} aria-hidden="true" />{t("Quản trị")}<ArrowUpRight size={16} aria-hidden="true" /></Link>}
    </nav>
    {user && <section className={styles.history} aria-labelledby="order-history">
      <h2 id="order-history">{t("Đơn hàng gần đây")}</h2>
      {loadFailed ? <p role="status">{t("Chưa tải được lịch sử đơn. Bạn có thể tra cứu bằng mã đơn.")}</p>
        : !orders.length ? <div className={styles.historyEmpty}>
          <p>{t("Bạn chưa đặt đơn nào bằng tài khoản này.")}</p><Link href="/collections" className="text-link">{t("Khám phá các bộ sưu tập")}</Link>
        </div> : <ul className={styles.historyList}>
          {orders.map(order => <li key={order.order_code}>
            <div>
              <Link href={'/orders/track?code=' + encodeURIComponent(order.order_code)} className="text-link">{order.order_code}</Link>
              <p>{t("Ngày muốn nhận") + " "}{order.delivery_date.split('-').reverse().join('/')}</p>
            </div>
            <span>{order.payment_method === qrPaymentMethod && order.status === 'processing' ? t("Đã tiếp nhận") : t(orderStatus[order.status] || order.status)}</span>
            <strong>{formatPrice(Number(order.total_amount))}</strong>
            <OrderReviews products={order.products} orderCode={order.order_code} />
          </li>)}
        </ul>}
    </section>}
  </section>;
}

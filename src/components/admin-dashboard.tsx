'use client';

import { useCallback, useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { orderStatus } from '@/lib/order-status';
import { ProductionSheet } from './production-sheet';
import { LocaleLink as Link, useText } from './locale-provider';

type DashboardData = {
  users: {id: number; full_name: string; email: string; created_at: string; last_login_at: string | null}[];
  orders: {id: number; order_code: string; customer_name: string; customer_email: string; total_amount: number; status: string; delivery_date: string; items: unknown}[];
  subscriptions: {id: number; email: string; created_at: string}[];
};
type Notification = { order_code: string };
const empty = { users: [], orders: [], subscriptions: [] };

export function AdminDashboard() {
  const [data, setData] = useState<DashboardData>(empty);
  const [message, setMessage] = useState('');
  const [updating, setUpdating] = useState<number | null>(null);
  const [alerts, setAlerts] = useState<{count: number; items: Notification[]}>({ count: 0, items: [] });
  const [alertsFailed, setAlertsFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const t = useText();

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/admin', { cache: 'no-store' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setData(result);
      return true;
    } catch {
      return false;
    }
  }, []);

  const checkNotifications = useCallback(async () => {
    if (document.visibilityState === 'hidden') return;
    try {
      const response = await fetch('/api/admin/notifications', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      setAlerts(await response.json());
      setAlertsFailed(false);
    } catch { setAlertsFailed(true); }
  }, []);

  useEffect(() => {
    const initial = window.setTimeout(() => {
      void load().then(ok => { if (!ok) setMessage('Không tải được dữ liệu quản trị.'); });
      void checkNotifications();
    }, 0);
    const timer = window.setInterval(checkNotifications, 15_000);
    document.addEventListener('visibilitychange', checkNotifications);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', checkNotifications);
    };
  }, [load, checkNotifications]);

  async function openOrder(orderCode: string) {
    if (!(await load())) {
      setMessage('Không tải được dữ liệu quản trị.');
      return;
    }
    try {
      const response = await fetch('/api/admin/notifications', { method: 'PATCH', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ orderCode }) });
      if (!response.ok) throw new Error();
      void checkNotifications();
      setOpen(false);
      requestAnimationFrame(() => {
        const row = document.getElementById(orderCode);
        row?.focus({ preventScroll: true });
        row?.scrollIntoView({ block: 'center' });
        if (!row) setMessage('Đơn hàng này không còn trong danh sách gần đây.');
      });
    } catch { setMessage('Chưa mở được thông báo.'); }
  }

  async function updateStatus(id: number, status: string) {
    setUpdating(id);
    try {
      const response = await fetch('/api/admin', { method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({id,status}) });
      if (!response.ok) throw new Error();
      setData(current => ({ ...current, orders: current.orders.map(order => order.id === id ? { ...order, status } : order) }));
      setMessage('Đã cập nhật trạng thái đơn.');
    } catch { setMessage('Chưa cập nhật được trạng thái.'); }
    finally { setUpdating(null); }
  }

  const date = (value: string) => new Date(value).toLocaleDateString(t('vi-VN', 'en-GB'));
  return <div className="container page-content">
    <div className="page-hero"><span className="eyebrow-light">{t('KHU VỰC QUẢN TRỊ','ADMINISTRATION')}</span>
      <h1>{t('Quản trị Miên Hương','Miên Hương Administration')}</h1>
      <p>{t('Theo dõi tài khoản khách hàng, đơn hàng và danh sách nhận thư.','Manage customer accounts, orders, and newsletter subscriptions.')}</p>
    </div>
    <section className="commerce-panel" aria-label={t('Thông báo đơn hàng','Order notifications')}>
      <button type="button" className="option" aria-expanded={open} aria-controls="order-alerts" onClick={() => setOpen(value => !value)}>
        <Bell size={17} aria-hidden="true" /> {t('Đơn hàng mới','New orders')} ({alerts.count})
      </button>
      <div id="order-alerts" hidden={!open}>
        {alertsFailed ? <p>{t('Chưa tải được thông báo.','Could not load notifications.')}</p>
          : !alerts.items.length ? <p>{t('Chưa có thông báo mới.','No new notifications.')}</p>
          : <ul className="order-review-panel">{alerts.items.map(item => <li key={item.order_code}>
            <button type="button" className="text-link" onClick={() => void openOrder(item.order_code)}>
              {t('Mở đơn','Open order')} {item.order_code}
            </button>
          </li>)}</ul>}
      </div>
    </section>
    {message && <p className="notice" role="status">{t(message)}</p>}
    <div className="admin-stats">
      <div className="stat-card"><span>{t('TÀI KHOẢN','ACCOUNTS')}</span><strong>{data.users.length}</strong></div>
      <div className="stat-card"><span>{t('ĐƠN HÀNG','ORDERS')}</span><strong>{data.orders.length}</strong></div>
      <div className="stat-card"><span>{t('ĐĂNG KÝ NHẬN TIN','SUBSCRIBERS')}</span><strong>{data.subscriptions.length}</strong></div>
    </div>
    <h2 className="admin-heading">{t('Đơn hàng gần đây','Recent orders')}</h2>
    <div className="table-wrap"><table className="data-table">
      <thead><tr>{['Mã đơn','Khách hàng','Email','Ngày giao','Tổng','Trạng thái'].map(cell => <th key={cell}>{t(cell)}</th>)}</tr></thead>
      <tbody>{data.orders.map(order => <tr key={order.id} id={order.order_code} tabIndex={-1}>
        <td>{order.order_code}<ProductionSheet orderCode={order.order_code} items={order.items}/></td>
        <td>{order.customer_name}</td><td>{order.customer_email}</td><td>{date(order.delivery_date + 'T00:00:00')}</td><td>{formatPrice(Number(order.total_amount))}</td>
        <td><select aria-label={t('Trạng thái','Status') + ' ' + order.order_code} value={order.status}
          disabled={updating !== null} onChange={event => void updateStatus(order.id,event.target.value)}>
          {Object.entries(orderStatus).map(([value,label]) => <option value={value} key={value}>{t(label)}</option>)}
        </select></td>
      </tr>)}</tbody>
    </table>{!data.orders.length && <p>{t('Chưa có đơn hàng.','No orders yet.')}</p>}</div>
    <h2 className="admin-heading">{t('Người dùng đã đăng ký','Registered customers')}</h2>
    <div className="table-wrap"><table className="data-table"><thead><tr>
      {['Tên','Email','Ngày tạo','Đăng nhập gần nhất'].map(cell => <th key={cell}>{t(cell)}</th>)}
    </tr></thead><tbody>{data.users.map(user => <tr key={user.id}><td>{user.full_name}</td><td>{user.email}</td>
      <td>{date(user.created_at)}</td><td>{user.last_login_at ? date(user.last_login_at) : t('Chưa đăng nhập','Never signed in')}</td></tr>)}</tbody></table></div>
    <h2 className="admin-heading">{t('Email đăng ký nhận tin','Newsletter subscriptions')}</h2>
    <div className="table-wrap"><table className="data-table"><thead><tr><th>Email</th><th>{t('Ngày đăng ký','Subscribed on')}</th></tr></thead>
      <tbody>{data.subscriptions.map(subscription => <tr key={subscription.id}><td>{subscription.email}</td><td>{date(subscription.created_at)}</td></tr>)}</tbody>
    </table></div>
    <Link className="text-link" href="/account">{t('Về tài khoản của tôi','Back to my account')}</Link>
  </div>;
}

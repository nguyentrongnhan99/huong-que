'use client';

import { useText } from '@/components/locale-provider';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { formatPrice } from '@/lib/data';
import { orderStatus, type OrderSummary } from '@/lib/order-status';
import { qrPaymentMethod } from '@/lib/demo-checkout';
import { OrderReviews } from './order-reviews';

export function OrderTracking({ code }: { code: string }) {
  const t = useText();
  const [order, setOrder] = useState<OrderSummary>();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [reviewAccess, setReviewAccess] = useState<{ email: string; products: { slug: string; name: string; reviewed: boolean }[] }>();

  async function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setOrder(undefined);
    setReviewAccess(undefined);
    setMessage('');
    try {
      const fields = Object.fromEntries(new FormData(event.currentTarget));
      const response = await fetch('/api/orders/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await response.json();
      if (response.ok) {
        setOrder(data.order);
        setReviewAccess({ email: String(fields.email), products: data.reviewProducts ?? [] });
      }
      else setMessage(data.error);
    } catch {
      setMessage('Chưa tra cứu được đơn. Mời bạn thử lại.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="commerce-panel">
      <form className="form-stack" onSubmit={lookup}>
        <label>{t("Mã đơn hàng")}<input name="code" defaultValue={code} autoCapitalize="characters" required maxLength={48} /></label>
        <label>{t("Email đặt hàng")}<input name="email" type="email" autoComplete="email" required /></label>
        <button className="btn" disabled={busy}>{busy ? t("Đang tìm…") : t("Tra cứu")}</button>
      </form>
      {message && <p className="notice" role="alert">{t(message)}</p>}
      {order && <div className="receipt-details" role="status">
        <h2>{order.payment_method === qrPaymentMethod && order.status === 'processing' ? t("Đã tiếp nhận") : t(orderStatus[order.status] || order.status)}</h2><p>{t("Mã đơn") + " "}{order.order_code}</p>
        {order.payment_method === qrPaymentMethod && <p>{qrPaymentMethod} · {order.status === 'paid' ? t("Đã xác nhận") : t("Chưa xác nhận")}</p>}
        <p>{t("Trạng thái đơn hàng ·") + " "}{['paid', 'processing'].includes(order.status) ? t("Chờ chuẩn bị") : t(orderStatus[order.status] || order.status)}</p>
        <p>{t("Ngày nhận mong muốn") + " "}{order.delivery_date.split('-').reverse().join('/')}</p>
        <strong>{formatPrice(Number(order.total_amount))}</strong>
      </div>}
      {order && reviewAccess && <OrderReviews key={order.order_code} products={reviewAccess.products} orderCode={order.order_code} email={reviewAccess.email} />}
    </div>
  );
}

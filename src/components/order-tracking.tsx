'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { formatPrice } from '@/lib/data';
import { orderStatus, type OrderSummary } from '@/lib/order-status';
import { qrPaymentMethod } from '@/lib/demo-checkout';

export function OrderTracking({ code }: { code: string }) {
  const [order, setOrder] = useState<OrderSummary>();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setOrder(undefined);
    setMessage('');
    try {
      const response = await fetch('/api/orders/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      const data = await response.json();
      if (response.ok) setOrder(data.order);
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
        <label>Mã đơn hàng<input name="code" defaultValue={code} autoCapitalize="characters" required maxLength={48} /></label>
        <label>Email đặt hàng<input name="email" type="email" autoComplete="email" required /></label>
        <button className="btn" disabled={busy}>{busy ? 'Đang tìm…' : 'Tra cứu'}</button>
      </form>
      {message && <p className="notice" role="alert">{message}</p>}
      {order && <div className="receipt-details" role="status">
        <h2>{order.payment_method === qrPaymentMethod && order.status === 'processing' ? 'Đã tiếp nhận' : orderStatus[order.status] || order.status}</h2><p>Mã đơn {order.order_code}</p>
        {order.payment_method === qrPaymentMethod && <p>{qrPaymentMethod} · {order.status === 'paid' ? 'Đã xác nhận' : 'Chưa xác nhận'}</p>}
        <p>Trạng thái đơn hàng · {['paid', 'processing'].includes(order.status) ? 'Chờ chuẩn bị' : orderStatus[order.status] || order.status}</p>
        <p>Ngày nhận mong muốn {order.delivery_date.split('-').reverse().join('/')}</p>
        <strong>{formatPrice(Number(order.total_amount))}</strong>
      </div>}
    </div>
  );
}

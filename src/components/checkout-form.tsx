'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { saveCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { formatPrice } from '@/lib/data';

export const receiptKey = 'mien-huong-latest-order';

export function CheckoutForm({ date }: { date: string }) {
  const items = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const requestId = useRef('');
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    requestId.current ||= crypto.randomUUID();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, items, requestId: requestId.current }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Chưa lưu được đơn.');
        return;
      }
      sessionStorage.setItem(receiptKey, JSON.stringify(result));
      saveCart([]);
      router.push('/orders/confirmation');
    } catch {
      setError('Chưa thể xác nhận đơn. Mời bạn thử lại.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!items) return <p role="status">Đang mở đơn hàng…</p>;
  if (!items.length) return <div className="commerce-panel"><h2>Giỏ hàng đang trống</h2><Link className="btn" href="/shop">Chọn nến</Link></div>;
  if (items.some(item => !item.selection)) return <div className="commerce-panel"><h2>Giỏ hàng cần cập nhật</h2><p>Hãy bỏ các sản phẩm cũ trước khi đặt hàng.</p><Link className="btn" href="/cart">Về giỏ hàng</Link></div>;

  return (
    <div className="checkout-grid">
      <form className="form-stack commerce-panel" onSubmit={submit}>
        <h2>Thông tin nhận hàng</h2>
        <label>Họ và tên<input name="name" required autoComplete="name" minLength={2} maxLength={120} /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
        <label>Số điện thoại<input name="phone" type="tel" required autoComplete="tel" minLength={8} maxLength={40} /></label>
        <label>Địa chỉ nhận hàng<textarea name="address" required autoComplete="street-address" minLength={8} maxLength={500} /></label>
        <label>Ngày muốn nhận hàng<input name="deliveryDate" type="date" min={date} required /></label>
        <label>Ghi chú cho đơn hàng<textarea name="note" maxLength={300} /></label>
        <p className="notice">Thanh toán mô phỏng. Bạn có thể hoàn thành trải nghiệm đặt hàng mà không cần chuyển tiền.</p>
        {error && <p className="notice" role="alert">{error}</p>}
        <button className="btn" disabled={submitting}>{submitting ? 'Đang lưu đơn…' : 'Xác nhận đơn mô phỏng'}</button>
      </form>
      <aside className="commerce-panel">
        <h2>Đơn hàng của bạn</h2>
        {items.map(item => <div className="summary-line" key={item.id}><span>{item.name} × {item.quantity}</span><span>{formatPrice(item.price * item.quantity)}</span></div>)}
        <div className="summary-line summary-total"><span>Tổng giá mô phỏng</span><strong>{formatPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0))}</strong></div>
        <Link className="text-link" href="/cart">Sửa giỏ hàng</Link>
      </aside>
    </div>
  );
}

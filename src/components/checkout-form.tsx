'use client';

import Link from 'next/link';
import { useState, useRef, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { getCart, saveCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { formatPrice } from '@/lib/data';
import { getShipping, shippingOptions } from '@/lib/pricing';
import { demoPaymentMethods, getDemoPaymentMethod, type CheckoutQuote } from '@/lib/demo-checkout';
import { demoEvent } from '@/lib/demo-events';

export const receiptKey = 'mien-huong-latest-order';
const checkoutKey = 'mien-huong-session-checkout-v2';
const attemptKey = 'mien-huong-payment-attempt';
const fields = { name: '', email: '', phone: '', address: '', deliveryDate: '', note: '', shipping: 'standard', voucher: '' };

function restoreFields(date: string): typeof fields {
  try {
    const previous = JSON.parse(sessionStorage.getItem(checkoutKey) || '{}');
    return { ...fields, deliveryDate: date, ...previous };
  } catch { return { ...fields, deliveryDate: date }; }
}

export function CheckoutForm({ date }: { date: string }) {
  const items = useCart();
  if (!items) return <p role="status">Đang mở đơn hàng…</p>;
  if (!items.length) return <div className="commerce-panel"><h2>Giỏ hàng đang trống</h2><Link className="btn" href="/collections">Chọn nến</Link></div>;
  if (items.some(item => !item.selection)) return <p>Hãy cập nhật sản phẩm cũ ở <Link className="text-link" href="/cart">giỏ hàng</Link> trước khi đặt.</p>;
  return <CheckoutFields date={date} items={items} />;
}

function CheckoutFields({ date, items }: { date: string; items: NonNullable<ReturnType<typeof useCart>> }) {
  const [values, setValues] = useState(() => restoreFields(date));
  const [quote, setQuote] = useState<CheckoutQuote>();
  const [phase, setPhase] = useState<'details' | 'review' | 'payment'>('details');
  const [methodId, setMethodId] = useState('qr');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ text: string; field?: string }>();
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const router = useRouter();
  const shipping = getShipping(values.shipping) ?? shippingOptions[0];
  const subtotal = quote?.subtotal ?? items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const method = getDemoPaymentMethod(methodId) ?? demoPaymentMethods[0];

  function changePhase(next: typeof phase) {
    setPhase(next);
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: 'center' });
    });
  }

  function update(key: keyof typeof fields, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    setQuote(undefined);
    setError(undefined);
    try { sessionStorage.setItem(checkoutKey, JSON.stringify(next)); } catch {}
  }

  async function checkout(outcome?: 'success' | 'fail' | 'cancel') {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(undefined);
    try {
      const payload = { ...values, items };
      if (outcome && !quote) return;
      if (outcome) {
        const signature = JSON.stringify({ ...payload, methodId });
        try { attempt.current ??= JSON.parse(sessionStorage.getItem(attemptKey) ?? 'null'); } catch {}
        if (attempt.current?.payload !== signature) {
          attempt.current = { id: crypto.randomUUID(), payload: signature };
          try { sessionStorage.setItem(attemptKey, JSON.stringify(attempt.current)); } catch {}
        }
      }
      const response = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(outcome
          ? { ...payload, action: 'pay', outcome, method: methodId, expectedTotal: quote?.totalAmount, requestId: attempt.current?.id }
          : { ...payload, action: 'review' }),
      });
      const result = await response.json();
      if (!response.ok || result.state === 'cancelled') {
        setError({ text: result.error || 'Chưa xác nhận được đơn.', field: result.field });
        if (result.state === 'cancelled') changePhase('review');
        if (result.field || response.status === 409) {
          setQuote(undefined);
          changePhase('details');
          if (result.field) requestAnimationFrame(() => (formRef.current?.elements.namedItem(result.field) as HTMLElement | null)?.focus());
        }
        return;
      }
      if (result.quote) {
        setQuote(result.quote);
        changePhase('review');
        return;
      }
      if (!result.orderCode) throw new Error('Missing receipt');
      try {
        sessionStorage.setItem(receiptKey, JSON.stringify(result));
        sessionStorage.removeItem(checkoutKey);
        sessionStorage.removeItem(attemptKey);
      } catch {}
      demoEvent('checkout_demo_complete');
      try {
        const purchased = new Map(items.map(item => [item.id, item]));
        saveCart(getCart().flatMap(item => {
          const previous = purchased.get(item.id);
          if (!previous || JSON.stringify(previous.selection) !== JSON.stringify(item.selection)) return [item];
          return item.quantity > previous.quantity ? [{ ...item, quantity: item.quantity - previous.quantity }] : [];
        }));
      } catch {}
      router.push('/order-confirmation?code=' + encodeURIComponent(result.orderCode));
    } catch {
      setError({ text: 'Chưa thể xác nhận đơn. Mời bạn thử lại.' });
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void checkout();
  }

  const fieldError = (name: string) => error?.field === name ? <small className="v2-field-error" role="alert">{error.text}</small> : null;
  return <div className="checkout-grid">
    <div>
      {phase === 'details' && <form ref={formRef} className="form-stack commerce-panel" onSubmit={review}>
        <h2 ref={headingRef} tabIndex={-1}>Thông tin nhận hàng</h2>
        <fieldset className="form-stack checkout-fields" disabled={busy}>
        <label>Họ và tên<input name="name" required minLength={2} maxLength={120} autoComplete="name" value={values.name} onChange={event=>update('name',event.target.value)}/>{fieldError('name')}</label>
        <label>Email<input name="email" required type="email" maxLength={254} autoComplete="email" value={values.email} onChange={event=>update('email',event.target.value)}/>{fieldError('email')}</label>
        <label>Số điện thoại<input name="phone" type="tel" required minLength={8} maxLength={40} autoComplete="tel" value={values.phone} onChange={event=>update('phone',event.target.value)}/>{fieldError('phone')}</label>
        <label>Địa chỉ nhận hàng<textarea name="address" required minLength={8} maxLength={500} autoComplete="street-address" value={values.address} onChange={event=>update('address',event.target.value)}/>{fieldError('address')}</label>
        <label>Phương thức giao<select name="shipping" value={values.shipping} onChange={event=>update('shipping',event.target.value)}>{shippingOptions.map(item=><option value={item.id} key={item.id}>{item.name} · {formatPrice(item.fee)}</option>)}</select>{fieldError('shipping')}</label>
        <label>Ngày muốn nhận<input name="deliveryDate" required type="date" min={date} value={values.deliveryDate} onChange={event=>update('deliveryDate',event.target.value)}/>{fieldError('deliveryDate')}</label>
        <label>Ghi chú cho đơn<textarea name="note" maxLength={300} value={values.note} onChange={event=>update('note',event.target.value)}/></label>
        <label>Mã ưu đãi<input name="voucher" placeholder="Nhập mã từ bộ thử (nếu có)" maxLength={30} autoCapitalize="characters" value={values.voucher} onChange={event=>update('voucher',event.target.value)}/>{fieldError('voucher')}</label>
        <button className="btn" disabled={busy}>{busy ? 'Đang kiểm tra…' : 'Kiểm tra đơn và ưu đãi'}</button>
        </fieldset>
      </form>}
      {phase === 'review' && <section className="form-stack commerce-panel">
        <h2 ref={headingRef} tabIndex={-1}>Kiểm tra và chọn thanh toán</h2>
        <div><strong>{values.name}</strong><p>{values.address}</p><p>{values.email} · {values.phone}</p>
          <p>{shipping.name} · {values.deliveryDate.split('-').reverse().join('/')}</p></div>
        <fieldset className="checkout-methods"><legend>Phương thức thanh toán thử nghiệm</legend>
          {demoPaymentMethods.map(item => <label key={item.id}><input type="radio" name="payment-method" value={item.id} checked={methodId===item.id}
            onChange={() => setMethodId(item.id)} /><span><strong>{item.name}</strong><small>{item.description}</small></span></label>)}
        </fieldset>
        <div className="commerce-actions"><button type="button" className="btn" onClick={() => { setError(undefined); changePhase('payment'); }}>Tiếp tục thanh toán</button>
          <button type="button" className="option" onClick={() => { setError(undefined); changePhase('details'); }}>Sửa thông tin</button></div>
      </section>}
      {phase === 'payment' && quote && <section className="form-stack commerce-panel">
        <h2 ref={headingRef} tabIndex={-1}>{method.name}</h2>
        <p>Số tiền thử nghiệm <strong>{formatPrice(quote.totalAmount)}</strong></p>
        {method.id === 'qr' && <QRCodeSVG value={'MIEN-HUONG-DEMO ' + quote.totalAmount + ' VND'} size={150} marginSize={4} title="Mã QR thử nghiệm Miên Hương" />}
        {method.id === 'transfer' && <p>Nội dung giao dịch mẫu <strong>MIEN HUONG DEMO</strong></p>}
        <div className="commerce-actions">
          <button className="btn" type="button" disabled={busy} onClick={() => void checkout('success')}>{busy ? 'Đang xác nhận…' : 'Xác nhận thanh toán thử nghiệm'}</button>
          <button className="option" type="button" disabled={busy} onClick={() => void checkout('fail')}>Thử giao dịch thất bại</button>
          <button className="text-link" type="button" disabled={busy} onClick={() => void checkout('cancel')}>Hủy thanh toán</button>
        </div>
      </section>}
      {error&&!error.field&&<p className="notice" role="alert">{error.text}</p>}
    </div>
    <aside className="commerce-panel" aria-label="Giá trị đơn hàng">
      <h2>Đơn của bạn</h2>{items.map(item=><div className="summary-line" key={item.id}><span>{item.name} × {item.quantity}</span><span>{formatPrice(item.price*item.quantity)}</span></div>)}
      <div className="summary-line"><span>Phí giao mô phỏng</span><span>{formatPrice(shipping.fee)}</span></div>
      {!!quote?.discount && <div className="summary-line"><span>Ưu đãi Chạm Hương</span><span>−{formatPrice(quote.discount)}</span></div>}
      <div className="summary-line summary-total"><span>Tổng thanh toán</span><strong>{formatPrice(quote?.totalAmount ?? subtotal + shipping.fee)}</strong></div>
      <p className="notice">Đơn thử nghiệm không trừ tiền và không giao hàng thực tế.</p>
      <Link className="text-link" href="/cart">Sửa giỏ hàng</Link>
    </aside>
  </div>;
}

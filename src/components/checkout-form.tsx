'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useState, useRef, type FormEvent } from 'react';
import { useLocaleRouter as useRouter } from '@/components/locale-provider';
import { QRCodeSVG } from 'qrcode.react';
import { StoreImage } from '@/components/store-image';
import { getCart, saveCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { orderDisplay } from '@/lib/order-display';
import { formatPrice } from '@/lib/data';
import { getShipping, shippingOptions } from '@/lib/pricing';
import type { CheckoutQuote } from '@/lib/demo-checkout';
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
  const t = useText();
  const items = useCart();
  if (!items) return <p role="status">{t("Đang mở đơn hàng…")}</p>;
  if (!items.length) return <div className="commerce-panel"><h2>{t("Giỏ hàng đang trống")}</h2><Link className="btn" href="/collections">{t("Chọn nến")}</Link></div>;
  if (items.some(item => !item.selection)) return <p>{t("Hãy cập nhật sản phẩm cũ ở") + " "}<Link className="text-link" href="/cart">{t("giỏ hàng")}</Link>{" " + t("trước khi đặt.")}</p>;
  return <CheckoutFields date={date} items={items} />;
}

function CheckoutFields({ date, items }: { date: string; items: NonNullable<ReturnType<typeof useCart>> }) {
  const t = useText();
  const display = orderDisplay(useLocale());
  const [values, setValues] = useState(() => restoreFields(date));
  const [quote, setQuote] = useState<CheckoutQuote & { orderCode: string }>();
  const [phase, setPhase] = useState<'details' | 'payment'>('details');
  const [copyMessage, setCopyMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ text: string; field?: string }>();
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const router = useRouter();
  const shipping = getShipping(values.shipping) ?? shippingOptions[0];
  const subtotal = quote?.subtotal ?? items.reduce((sum, item) => sum + item.price * item.quantity, 0);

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

  async function checkout(action: 'review' | 'place') {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(undefined);
    try {
      const payload = { ...values, items };
      const signature = JSON.stringify(payload);
      try { attempt.current ??= JSON.parse(sessionStorage.getItem(attemptKey) ?? 'null'); } catch {}
      if (action === 'place' && (!quote || attempt.current?.payload !== signature)) {
        setQuote(undefined);
        setError({ text: 'Giỏ hàng đã thay đổi. Vui lòng kiểm tra lại trước khi xác nhận.' });
        changePhase('details');
        return;
      }
      if (attempt.current?.payload !== signature) {
        attempt.current = { id: crypto.randomUUID(), payload: signature };
        try { sessionStorage.setItem(attemptKey, JSON.stringify(attempt.current)); } catch {}
      }
      const response = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, action, orderCode: quote?.orderCode, expectedTotal: quote?.totalAmount, requestId: attempt.current.id }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError({ text: result.error || 'Chưa xác nhận được đơn.', field: result.field });
        if (result.field || response.status === 409) {
          setQuote(undefined);
          changePhase('details');
          if (result.field) requestAnimationFrame(() => (formRef.current?.elements.namedItem(result.field) as HTMLElement | null)?.focus());
        }
        return;
      }
      if (result.quote && result.orderCode) {
        setQuote({ ...result.quote, orderCode: result.orderCode });
        setCopyMessage('');
        changePhase('payment');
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
    void checkout('review');
  }

  async function copyReference(reference: string) {
    try {
      await navigator.clipboard.writeText(reference);
      setCopyMessage('Đã sao chép nội dung');
    } catch {
      setCopyMessage('Bạn có thể chọn mã đơn và sao chép thủ công.');
    }
  }

  const fieldError = (name: string) => error?.field === name ? <small className="v2-field-error" role="alert">{t(error.text)}</small> : null;
  return <>
  <ol className="checkout-progress" aria-label={t("Các bước đặt hàng")}>
    <li aria-current={phase === 'details' ? 'step' : undefined}>{t("1. Thông tin")}</li>
    <li aria-current={phase === 'payment' ? 'step' : undefined}>{t("2. Thanh toán")}</li>
  </ol>
  <div className="checkout-grid">
    <div>
      {phase === 'details' && <form ref={formRef} className="form-stack commerce-panel" onSubmit={review}>
        <h2 ref={headingRef} tabIndex={-1}>{t("Thông tin nhận hàng")}</h2>
        <fieldset className="form-stack checkout-fields" disabled={busy}>
        <label>{t("Họ và tên")}<input name="name" required minLength={2} maxLength={120} autoComplete="name" value={values.name} onChange={event=>update('name',event.target.value)}/>{fieldError('name')}</label>
        <label>Email<input name="email" required type="email" maxLength={254} autoComplete="email" value={values.email} onChange={event=>update('email',event.target.value)}/>{fieldError('email')}</label>
        <label>{t("Số điện thoại")}<input name="phone" type="tel" required minLength={8} maxLength={40} autoComplete="tel" value={values.phone} onChange={event=>update('phone',event.target.value)}/>{fieldError('phone')}</label>
        <label>{t("Địa chỉ nhận hàng")}<textarea name="address" required minLength={8} maxLength={500} autoComplete="street-address" value={values.address} onChange={event=>update('address',event.target.value)}/>{fieldError('address')}</label>
        <label>{t("Phương thức giao")}<select name="shipping" value={values.shipping} onChange={event=>update('shipping',event.target.value)}>{shippingOptions.map(item=><option value={item.id} key={item.id}>{t(item.name)} · {formatPrice(item.fee)}</option>)}</select>{fieldError('shipping')}</label>
        <label>{t("Ngày muốn nhận")}<input name="deliveryDate" required type="date" min={date} value={values.deliveryDate} onChange={event=>update('deliveryDate',event.target.value)}/>{fieldError('deliveryDate')}</label>
        <label>{t("Ghi chú cho đơn")}<textarea name="note" maxLength={300} value={values.note} onChange={event=>update('note',event.target.value)}/></label>
        <label>{t("Mã ưu đãi")}<input name="voucher" placeholder={t("Nhập mã từ bộ thử (nếu có)")} maxLength={30} autoCapitalize="characters" value={values.voucher} onChange={event=>update('voucher',event.target.value)}/>{fieldError('voucher')}</label>
        <button className="btn" disabled={busy}>{busy ? t("Đang kiểm tra…") : t("Tiếp tục thanh toán")}</button>
        </fieldset>
      </form>}
      {phase === 'payment' && quote && <section className="form-stack commerce-panel checkout-qr-panel">
        <h2 ref={headingRef} tabIndex={-1}>{t("Thanh toán chuyển khoản ngân hàng")}</h2>
        <p>{t("Quét mã QR bằng camera điện thoại để xem mã đơn và số tiền.")}</p>
        <div className="checkout-qr">
          <QRCodeSVG value={`Miên Hương\nMã đơn: ${quote.orderCode}\nSố tiền: ${quote.totalAmount} VND`} size={224} marginSize={4} title={t("Mã QR thông tin đơn hàng")} />
          <span>{t("Tổng thanh toán")}</span><strong>{formatPrice(quote.totalAmount)}</strong>
        </div>
        <div className="checkout-reference">
          <strong>{t("Nội dung chuyển khoản")}</strong>
          <code>{quote.orderCode}</code>
          <button type="button" className="option" onClick={() => void copyReference(quote.orderCode)}>{t("Sao chép")}</button>
          {copyMessage && <small role="status">{t(copyMessage)}</small>}
        </div>
        <div className="commerce-actions">
          <button className="btn" type="button" disabled={busy} onClick={() => void checkout('place')}>{busy ? t("Đang ghi nhận…") : t("Xác nhận đơn hàng", "Confirm order")}</button>
          <button className="text-link" type="button" disabled={busy} onClick={() => { setError(undefined); changePhase('details'); }}>{t("Sửa thông tin")}</button>
        </div>
      </section>}
      {error&&!error.field&&<p className="notice" role="alert">{t(error.text)}</p>}
    </div>
    <aside className="commerce-panel" aria-label={t("Giá trị đơn hàng")}>
      <h2>{t("Tóm tắt đơn hàng")}</h2>
      <ul className="checkout-lines">{items.map(item=><li key={item.id}>
        <StoreImage src={item.image} alt="" width={60} height={60} unoptimized />
        <div><strong>{display.name(item.name)}</strong><span>{t("Số lượng") + " "}{item.quantity}</span></div>
        <strong>{formatPrice(item.price*item.quantity)}</strong>
      </li>)}</ul>
      <div className="summary-line"><span>{t("Tạm tính")}</span><span>{formatPrice(subtotal)}</span></div>
      <div className="summary-line"><span>{t("Phí vận chuyển")}</span><span>{formatPrice(shipping.fee)}</span></div>
      {!!quote?.discount && <div className="summary-line"><span>{t("Ưu đãi Chạm Hương")}</span><span>−{formatPrice(quote.discount)}</span></div>}
      <div className="summary-line summary-total"><span>{t("Tổng thanh toán")}</span><strong>{formatPrice(quote?.totalAmount ?? subtotal + shipping.fee)}</strong></div>
      <Link className="text-link" href="/cart">{t("Sửa giỏ hàng")}</Link>
    </aside>
  </div></>;
}

'use client';

import { useState, type FormEvent } from 'react';
import { LocaleLink as Link, useLocale, useText } from './locale-provider';

import { englishProducts } from '@/lib/english-content';

type Product = { slug: string; name: string; reviewed: boolean };

export function OrderReviews({ products, orderCode, email }: { products: Product[]; orderCode: string; email?: string }) {
  const t = useText();
  const [submitted, setSubmitted] = useState<string[]>([]);
  if (!products.length) return null;
  return <section className="order-review-panel">
    <h3>{t('Đánh giá sản phẩm đã nhận', 'Review delivered products')}</h3>
    {products.map(product => <OrderProductReview key={product.slug}
      product={{ ...product, reviewed: product.reviewed || submitted.includes(product.slug) }}
      orderCode={orderCode} email={email} onSaved={() => setSubmitted(value => [...value, product.slug])} />)}
  </section>;
}

function OrderProductReview({ product, orderCode, email, onSaved }: { product: Product; orderCode: string; email?: string; onSaved: () => void }) {
  const t = useText();
  const name = (useLocale() === "en" && englishProducts[product.slug]?.name) || product.name;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage('');
    const fields = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/reviews/' + encodeURIComponent(product.slug), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderCode, email, rating: Number(fields.get('rating')), comment: fields.get('comment') }),
      });
      if (response.ok || response.status === 409) onSaved();
      else setMessage(t((await response.json()).error));
    } catch {
      setMessage(t('Chưa gửi được đánh giá. Mời bạn thử lại.', 'Could not send the review. Please try again.'));
    } finally { setBusy(false); }
  }
  if (product.reviewed) return <p role="status">{name} · {t('Đã đánh giá', 'Reviewed')} · <Link href={'/product/' + product.slug + '#customer-reviews'} className="text-link">
    {t('Xem đánh giá', 'See reviews')}
  </Link></p>;
  return <details>
    <summary>{t('Viết đánh giá', 'Write a review')} · {name}</summary>
    <form className="form-stack" onSubmit={submit}>
      <label>{t('Số sao', 'Rating')}<select name="rating" defaultValue="5">{[5, 4, 3, 2, 1].map(rating =>
        <option key={rating} value={rating}>{t(rating + ' sao', rating + ' / 5')}</option>)}</select></label>
      <label>{t('Nhận xét', 'Review')}<textarea name="comment" required maxLength={600} rows={3} /></label>
      <button className="btn" disabled={busy}>{busy ? t('Đang gửi…', 'Submitting…') : t('Gửi đánh giá', 'Submit review')}</button>
      {message && <p role="alert">{message}</p>}
    </form>
  </details>;
}

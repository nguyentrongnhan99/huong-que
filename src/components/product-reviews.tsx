'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';

type Review = { rating: number; comment: string; created_at: string };

export function ProductReviews({ slug }: { slug: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [message, setMessage] = useState('');
  const [needsLogin, setNeedsLogin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const url = '/api/reviews/' + encodeURIComponent(slug);

  const loadReviews = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error('Review request failed');
      const data = await response.json();
      setReviews(data.reviews);
      setLoadState('ready');
    } catch {
      if (!signal?.aborted) setLoadState('error');
    }
  }, [url]);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) void loadReviews(controller.signal);
    });
    return () => controller.abort();
  }, [loadReviews]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setNeedsLogin(false);
    setMessage('');
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: Number(fields.get('rating')), comment: fields.get('comment') }),
      });
      if (response.ok) {
        form.reset();
        setMessage('Đã lưu đánh giá của bạn.');
        await loadReviews();
      } else {
        setNeedsLogin(response.status === 401);
        setMessage((await response.json()).error);
      }
    } catch {
      setMessage('Chưa gửi được đánh giá. Mời bạn thử lại.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="product-reviews">
      <h2>Đánh giá của khách</h2>
      {loadState === 'loading' && <p>Đang tải đánh giá…</p>}
      {loadState === 'error' && <p>Chưa tải được đánh giá.</p>}
      {loadState === 'ready' && !reviews.length && <p>Chưa có đánh giá cho sản phẩm này.</p>}
      {reviews.map((review, index) => <article key={review.created_at + index}>
        <strong aria-label={review.rating + ' trên 5 sao'}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</strong>
        <p>{review.comment}</p>
        <time dateTime={review.created_at}>{new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(review.created_at))}</time>
      </article>)}
      <form className="form-stack" onSubmit={submit}>
        <label>Số sao<select name="rating" defaultValue="5">{[5, 4, 3, 2, 1].map(rating => <option key={rating} value={rating}>{rating} sao</option>)}</select></label>
        <label>Nhận xét<textarea name="comment" required maxLength={600} placeholder="Chia sẻ trải nghiệm của bạn" /></label>
        <button className="btn" disabled={busy}>{busy ? 'Đang gửi…' : 'Gửi đánh giá'}</button>
      </form>
      {message && <p role="status">{message} {needsLogin && <Link className="text-link" href="/auth/login">Đăng nhập</Link>}</p>}
    </section>
  );
}

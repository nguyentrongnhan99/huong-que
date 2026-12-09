'use client';

import { useEffect, useState } from 'react';
import { useLocale, useText } from './locale-provider';

type Review = { rating: number; comment: string; created_at: string };

export function ProductReviews({ slug }: { slug: string }) {
  const [reviews, setReviews] = useState<Review[]>();
  const [failed, setFailed] = useState(false);
  const locale = useLocale();
  const t = useText();

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/reviews/' + encodeURIComponent(slug), { signal: controller.signal, cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw new Error('Reviews unavailable');
        return (await response.json()).reviews as Review[];
      })
      .then(items => { if (!controller.signal.aborted) setReviews(items); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [slug]);

  return <section className="product-reviews" id="customer-reviews" aria-labelledby="customer-reviews-title">
    <h2 id="customer-reviews-title">{t('Đánh giá từ khách đã mua', 'Customer Reviews')}</h2>
    {failed ? <p role="status">{t('Chưa tải được đánh giá.', 'Could not load reviews.')}</p>
      : !reviews ? <p role="status">{t('Đang tải đánh giá…', 'Loading reviews…')}</p>
      : !reviews.length && <p>{t('Chưa có đánh giá cho sản phẩm này.', 'This product has no reviews yet.')}</p>}
    {reviews?.map((review, index) => <article key={review.created_at + index}>
      <strong aria-label={t(review.rating + ' trên 5 sao', review.rating + ' out of 5 stars')}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</strong>
      <span className="verified-review">{t('Khách đã mua', 'Verified buyer')}</span>
      <p>{review.comment}</p>
      <time dateTime={review.created_at}>{new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN',
        { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(review.created_at))}</time>
    </article>)}
  </section>;
}

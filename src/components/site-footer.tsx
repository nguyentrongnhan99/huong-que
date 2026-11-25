'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MienWordmark } from './mien-wordmark';

export function SiteFooter({ socialUrl }: { socialUrl?: string }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get('email') || '').trim().toLowerCase();
    setMessage('');
    setBusy(true);
    try {
      const response = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        setMessage(response.status === 409 ? 'Bạn đã đăng ký nhận thư bằng email này.' : 'Chưa thể đăng ký. Vui lòng thử lại sau.');
        return;
      }
      setMessage('Miên Hương đã nhận đăng ký của bạn. Cảm ơn bạn đã ghé thăm.');
      form.reset();
    } catch {
      setMessage('Chưa thể đăng ký. Vui lòng thử lại sau.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <footer className="mh-footer">
      <div className="mh-shell">
        <div className="mh-footer-grid">
          <section className="mh-footer-brand">
            <MienWordmark />
            <p>Gói hồn Việt, dệt miền ký ức.</p>
            <p>Nến thơm, gốm Việt và những câu chuyện có thể mang về nhà.</p>
          </section>
          <nav aria-label="Khám phá Miên Hương">
            <h2>Khám phá</h2>
            <Link href="/collections">Bộ sưu tập</Link>
            <Link href="/discovery">Chạm Hương</Link>
            <Link href="/customize">Dệt Hương</Link>
            <Link href="/scents">Chuyện của hương</Link>
          </nav>
          <nav aria-label="Hỗ trợ khách hàng">
            <h2>Hỗ trợ</h2>
            <Link href="/orders/track">Tra cứu đơn hàng</Link>
            <Link href="/wishlist">Danh sách yêu thích</Link>
            <Link href="/contact">Liên hệ</Link>
            <Link href="/faq">Câu hỏi thường gặp</Link>
            <Link href="/policies">Chính sách</Link>
            {socialUrl && <a href={socialUrl} target="_blank" rel="noreferrer">Mạng xã hội <ArrowUpRight size={13} aria-hidden="true" /></a>}
          </nav>
          <section className="mh-newsletter" aria-labelledby="thu-mien-huong">
            <h2 id="thu-mien-huong">Thư từ Miên Hương</h2>
            <p>Nhận tin về bộ sưu tập và những câu chuyện mùi hương mới.</p>
            <form onSubmit={subscribe}>
              <label htmlFor="mh-newsletter-email" className="sr-only">Địa chỉ email</label>
              <input id="mh-newsletter-email" name="email" type="email" autoComplete="email" placeholder="Địa chỉ email" required />
              <button disabled={busy} aria-label="Đăng ký nhận thư"><ArrowRight size={19} aria-hidden="true" /></button>
            </form>
            <p className="mh-newsletter-status" role="status">{message}</p>
          </section>
        </div>
        <div className="mh-footer-bottom">
          <span>© Miên Hương</span>
          <Link href="/about">Câu chuyện thương hiệu <ArrowUpRight size={12} aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}

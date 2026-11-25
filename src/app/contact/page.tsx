import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Liên hệ' };

export default function Contact() {
  const contactEmail = process.env.MIEN_HUONG_CONTACT_EMAIL?.trim();
  const email = contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail) ? contactEmail : undefined;

  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">HỖ TRỢ</p>
        <h1>Liên hệ Miên Hương</h1>
        <p>Tìm hướng dẫn chọn mùi, thiết kế nến, quét mã QR và tra cứu đơn hàng.</p>
      </header>
      <section className="mh-prose mh-section" aria-label="Các kênh hỗ trợ">
        <h2>Hỗ trợ khách hàng</h2>
        {email ? (
          <p>Gửi câu hỏi của bạn đến <a className="mh-text-link" href={`mailto:${email}`}>{email}</a>. Nếu hỏi về đơn hàng, hãy ghi kèm mã đơn.</p>
        ) : (
          <p>Email hỗ trợ chính thức đang được cập nhật. Các hướng dẫn và thông tin đơn hàng có sẵn bên dưới.</p>
        )}
        <div className="mh-actions">
          <Link className="mh-button" href="/faq">Xem câu hỏi thường gặp</Link>
          <Link className="mh-text-link" href="/orders/track">Tra cứu đơn hàng</Link>
        </div>
      </section>
    </>
  );
}

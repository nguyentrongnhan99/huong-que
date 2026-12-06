import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactDetails } from '@/components/contact-details';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = { title: 'Liên hệ' };

export default function Contact() {
  return <>
    <header className="mh-page-hero">
      <p className="mh-overline">HỖ TRỢ</p><h1>Liên hệ Miên Hương</h1>
      <p>Tìm hướng dẫn chọn mùi, thiết kế nến, quét mã QR và tra cứu đơn hàng.</p>
    </header>
    <div className="mh-help-content mh-contact-layout">
      <section className="commerce-panel mh-help-copy" aria-labelledby="contact-info">
        <h2 id="contact-info">Thông tin liên hệ</h2><ContactDetails />
        <p>Nếu hỏi về đơn hàng, bạn có thể ghi kèm mã đơn và mô tả vấn đề để Miên Hương hỗ trợ.</p>
        <div className="mh-actions"><Link className="text-link" href="/faq">Câu hỏi thường gặp</Link><Link className="text-link" href="/orders/track">Tra cứu đơn hàng</Link></div>
      </section>
      <ContactForm />
    </div>
  </>;
}

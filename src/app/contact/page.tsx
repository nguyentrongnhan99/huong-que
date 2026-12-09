import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ContactDetails } from '@/components/contact-details';
import { ContactForm } from '@/components/contact-form';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Liên hệ') };
}

export default async function Contact() {
  const t = await serverText();
  return <>
    <header className="mh-page-hero">
      <p className="mh-overline">{t("HỖ TRỢ")}</p><h1>{t("Liên hệ Miên Hương")}</h1>
      <p>{t("Tìm hướng dẫn chọn mùi, thiết kế nến, quét mã QR và tra cứu đơn hàng.")}</p>
    </header>
    <div className="mh-help-content mh-contact-layout">
      <section className="commerce-panel mh-help-copy" aria-labelledby="contact-info">
        <h2 id="contact-info">{t("Thông tin liên hệ")}</h2><ContactDetails />
        <p>{t("Nếu hỏi về đơn hàng, bạn có thể ghi kèm mã đơn và mô tả vấn đề để Miên Hương hỗ trợ.")}</p>
        <div className="mh-actions"><Link className="text-link" href="/faq">{t("Câu hỏi thường gặp")}</Link><Link className="text-link" href="/orders/track">{t("Tra cứu đơn hàng")}</Link></div>
      </section>
      <ContactForm />
    </div>
  </>;
}

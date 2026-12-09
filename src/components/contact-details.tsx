import { serverText } from '@/lib/server-locale';
export async function ContactDetails() {
  const t = await serverText();
  return <div className="mh-contact-info">
    <dl>
      <div><dt>{t("Thương hiệu")}</dt><dd>Miên Hương</dd></div>
      <div><dt>Hotline</dt><dd><a href="tel:1900123456">1900 1234 56</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:nenthom@mienhuong.vn">nenthom@mienhuong.vn</a></dd></div>
      <div><dt>{t("Địa chỉ")}</dt><dd>{t("1 Nguyễn Huệ, Quận 1, TP.HCM")}</dd></div>
      <div><dt>{t("Thời gian hỗ trợ")}</dt><dd>{t("Thứ 2 – Chủ Nhật, 8:00–21:00")}</dd></div>
    </dl>
    <nav aria-label={t("Mạng xã hội")} className="mh-contact-social">
      <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3l.5-3H14V8c0-1.1.3-2 2-2h1.7V3.3C17.3 3.2 16.3 3 15 3c-2.7 0-4.5 1.6-4.5 4.6V10H8v3h2.5v9z" /></svg>
      </a>
      <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none" /></svg>
      </a>
    </nav>
  </div>;
}

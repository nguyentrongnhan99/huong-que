import { serverText } from '@/lib/server-locale';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ArrowUpRight } from 'lucide-react';
import { MienWordmark } from './mien-wordmark';

export async function SiteFooter({socialUrl}:{socialUrl?:string}){
  const t = await serverText();
  return <footer className="mh-footer"><div className="mh-shell"><div className="mh-footer-grid">
    <section className="mh-footer-brand"><MienWordmark/><p>{t("Gói hồn Việt, dệt miền ký ức")}</p></section>
    <nav aria-label={t("Khám phá")}><h2>{t("Khám phá")}</h2><Link href="/collections">{t("Bộ sưu tập")}</Link><Link href="/cham-huong">{t("Chạm Hương")}</Link><Link href="/studio">{t("Dệt Hương")}</Link><Link href="/scent-finder">{t("Tìm mùi")}</Link><Link href="/stories">{t("Chuyện hương")}</Link></nav>
    <nav aria-label="Miên Hương"><h2>Miên Hương</h2><Link href="/about#cau-chuyen-thuong-hieu">{t("Thương hiệu")}</Link><Link href="/about#gallery-gom">{t("Thiết kế gốm")}</Link>{socialUrl&&<a href={socialUrl} rel="noreferrer" target="_blank">{t("Mạng xã hội") + " "}<ArrowUpRight size={13}/></a>}</nav>
    <nav aria-label={t("Hỗ trợ")}><h2>{t("Hỗ trợ")}</h2><Link href="/faq">FAQ</Link><Link href="/policies">{t("Điều khoản & Chính sách")}</Link><Link href="/contact">{t("Liên hệ")}</Link><Link href="/orders/track">{t("Tra cứu đơn")}</Link></nav>
  </div><div className="mh-footer-bottom"><span>© Miên Hương</span><Link href="/about">{t("Về Miên Hương")}</Link></div></div></footer>;
}

import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';

export const metadata:Metadata={title:'Hỗ trợ Miên Hương'};
export default async function Support(){
  const t = await serverText();
  return <><section className="page-hero"><h1>{t("Hỗ trợ Miên Hương")}</h1><p>{t("Hướng dẫn chọn mùi, chăm sóc nến và trải nghiệm đặt hàng.")}</p></section>
  <section className="container section"><div className="commerce-actions"><Link className="btn btn-outline" href="/faq">{t("Câu hỏi thường gặp")}</Link><Link className="btn btn-outline" href="/policies">{t("Điều khoản & Chính sách")}</Link><Link className="btn btn-outline" href="/orders/track">{t("Tra cứu đơn")}</Link><Link className="btn btn-outline" href="/contact#gui-thac-mac">{t("Gửi câu hỏi")}</Link></div>
    <section className="commerce-panel form-stack"><h2>{t("Báo giá quà tặng doanh nghiệp")}</h2><p>{t("Gửi tên công ty, số lượng, ngân sách và ngày cần nhận quà để Miên Hương tư vấn.")}</p><Link className="text-link" href="/contact#gui-thac-mac">{t("Yêu cầu báo giá")}</Link></section>
  </section></>;
}

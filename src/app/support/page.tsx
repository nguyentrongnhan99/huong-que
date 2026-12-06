import type { Metadata } from 'next';
import Link from 'next/link';
import { InquiryForms } from '@/components/inquiry-forms';

export const metadata:Metadata={title:'Hỗ trợ Miên Hương'};
export default function Support(){
  return <><section className="page-hero"><h1>Hỗ trợ Miên Hương</h1><p>Hướng dẫn chọn mùi, chăm sóc nến và trải nghiệm đặt hàng.</p></section>
  <section className="container section"><div className="commerce-actions"><Link className="btn btn-outline" href="/faq">Câu hỏi thường gặp</Link><Link className="btn btn-outline" href="/policies">Điều khoản &amp; Chính sách</Link><Link className="btn btn-outline" href="/orders/track">Tra cứu đơn</Link><Link className="btn btn-outline" href="/contact#gui-thac-mac">Gửi câu hỏi</Link></div><InquiryForms/></section></>;
}

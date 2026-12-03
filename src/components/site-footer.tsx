import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MienWordmark } from './mien-wordmark';

export function SiteFooter({socialUrl}:{socialUrl?:string}){
  return <footer className="mh-footer"><div className="mh-shell"><div className="mh-footer-grid">
    <section className="mh-footer-brand"><MienWordmark/><p>Gói hồn Việt, dệt miền ký ức.</p></section>
    <nav aria-label="Khám phá"><h2>Khám phá</h2><Link href="/collections">Bộ sưu tập</Link><Link href="/cham-huong">Chạm Hương</Link><Link href="/studio">Dệt Hương</Link><Link href="/scent-finder">Tìm mùi</Link><Link href="/stories">Chuyện hương</Link></nav>
    <nav aria-label="Miên Hương"><h2>Miên Hương</h2><Link href="/about">Thương hiệu</Link><Link href="/about#gallery-gom">Thiết kế gốm</Link><Link href="/refill">Kế hoạch Refill</Link>{socialUrl&&<a href={socialUrl} rel="noreferrer" target="_blank">Mạng xã hội <ArrowUpRight size={13}/></a>}</nav>
    <nav aria-label="Hỗ trợ"><h2>Hỗ trợ</h2><Link href="/faq">FAQ</Link><Link href="/policies">Chính sách demo</Link><Link href="/support">Liên hệ và báo giá</Link><Link href="/orders/track">Tra cứu đơn</Link></nav>
  </div><div className="mh-footer-bottom"><span>© Miên Hương</span><Link href="/about">Về Miên Hương</Link></div></div></footer>;
}

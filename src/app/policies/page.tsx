import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactDetails } from '@/components/contact-details';
import { SupportBlocks } from '@/components/support-blocks';
import { policyGroups } from '@/lib/support-content';

export const metadata: Metadata = { title: 'Điều khoản & Chính sách' };

export default function Policies() {
  return <>
    <header className="mh-page-hero">
      <h1>Điều khoản &amp; Chính sách</h1>
      <p>Thông tin về quyền riêng tư, đặt hàng và cá nhân hóa tại Miên Hương.</p>
    </header>
    <div className="mh-help-content">
      <nav className="mh-policy-nav" aria-label="Mục chính sách">
        {policyGroups.map(({ id, title }) => <a className="option" key={id} href={'#'+id}>{title}</a>)}
      </nav>
      <p className="notice">Website đang ở chế độ trải nghiệm. Khoản thanh toán và giao hàng trong đơn là dữ liệu mô phỏng.</p>
      {policyGroups.map(({ id, title, items }) => <section key={id} id={id} className="mh-policy-section mh-help-copy">
        <h2>{title}</h2>
        {items.map(item => <section key={item.title}><h3>{item.title}</h3>
          {item.contact ? <ContactDetails /> : <SupportBlocks body={item.body} />}
        </section>)}
      </section>)}
      <div className="mh-help-cta"><Link className="btn" href="/contact#gui-thac-mac">Liên hệ Miên Hương</Link></div>
    </div>
  </>;
}

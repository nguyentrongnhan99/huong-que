import { getLocale, serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ContactDetails } from '@/components/contact-details';
import { SupportBlocks } from '@/components/support-blocks';
import { englishPolicyGroups } from '@/lib/support-content-en';
import { policyGroups } from '@/lib/support-content';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Điều khoản & Chính sách') };
}

export default async function Policies() {
  const t = await serverText();
  const groups = (await getLocale()) === "en" ? englishPolicyGroups : policyGroups;
  return <>
    <header className="mh-page-hero">
      <h1>{t("Điều khoản & Chính sách")}</h1>
      <p>{t("Thông tin về quyền riêng tư, đặt hàng và cá nhân hóa tại Miên Hương.")}</p>
    </header>
    <div className="mh-help-content">
      <nav className="mh-policy-nav" aria-label={t("Mục chính sách")}>
        {groups.map(({ id, title }) => <a className="option" key={id} href={'#'+id}>{title}</a>)}
      </nav>
      {groups.map(({ id, title, items }) => <section key={id} id={id} className="mh-policy-section mh-help-copy">
        <h2>{title}</h2>
        {items.map(item => <section key={item.title}><h3>{item.title}</h3>
          {item.contact ? <ContactDetails /> : <SupportBlocks body={item.body} />}
        </section>)}
      </section>)}
      <div className="mh-help-cta"><Link className="btn" href="/contact#gui-thac-mac">{t("Liên hệ Miên Hương")}</Link></div>
    </div>
  </>;
}

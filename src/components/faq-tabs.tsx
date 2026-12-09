'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { useRef, useState } from 'react';
import { LocaleLink as Link } from '@/components/locale-provider';
import { Flame, Palette, Package, ShieldCheck } from 'lucide-react';
import { faqContact, faqGroups } from '@/lib/support-content';
import { englishFaqContact, englishFaqGroups } from '@/lib/support-content-en';
import { SupportBlocks } from './support-blocks';

const icons = [Flame, Palette, Package, ShieldCheck];

export function FaqTabs() {
  const t = useText();
  const en = useLocale() === "en";
  const groups = en ? englishFaqGroups : faqGroups;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  return <section className="mh-help-content" aria-label={t("Giải đáp thắc mắc")}>
    <div className="mh-faq-tabs" role="tablist" aria-label={t("Nhóm câu hỏi")}>
      {groups.map(({ id, title }, index) => {
        const Icon = icons[index];
        return <button key={id} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={'tab-'+id}
          aria-selected={active === index} aria-controls={'faq-'+id} tabIndex={active === index ? 0 : -1}
          onClick={() => setActive(index)} onKeyDown={event => {
            const last = groups.length - 1;
            const target = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1,
              Home: 0, End: last }[event.key];
            if (target === undefined) return;
            event.preventDefault();
            setActive(target);
            tabs.current[target]?.focus();
          }}><Icon size={20} aria-hidden="true" />{title}</button>;
      })}
    </div>
    {groups.map(({ id, items }, index) => <div key={id} className="mh-faq-panel" id={'faq-'+id} role="tabpanel" aria-labelledby={'tab-'+id} hidden={active !== index}>
      {items.map(({ title, body }) => <details key={title}><summary>{title}</summary><div className="mh-help-copy"><SupportBlocks body={body} /></div></details>)}
    </div>)}
    <div className="mh-help-cta"><p>{en ? englishFaqContact : faqContact}</p><Link className="btn" href="/contact#gui-thac-mac">{t("Liên hệ Miên Hương")}</Link></div>
  </section>;
}

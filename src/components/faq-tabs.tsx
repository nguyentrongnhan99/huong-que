'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Flame, Palette, Package, ShieldCheck } from 'lucide-react';
import { faqContact, faqGroups } from '@/lib/support-content';
import { SupportBlocks } from './support-blocks';

const icons = [Flame, Palette, Package, ShieldCheck];

export function FaqTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  return <section className="mh-help-content" aria-label="Giải đáp thắc mắc">
    <div className="mh-faq-tabs" role="tablist" aria-label="Nhóm câu hỏi">
      {faqGroups.map(({ id, title }, index) => {
        const Icon = icons[index];
        return <button key={id} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={'tab-'+id}
          aria-selected={active === index} aria-controls={'faq-'+id} tabIndex={active === index ? 0 : -1}
          onClick={() => setActive(index)} onKeyDown={event => {
            const last = faqGroups.length - 1;
            const target = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1,
              Home: 0, End: last }[event.key];
            if (target === undefined) return;
            event.preventDefault();
            setActive(target);
            tabs.current[target]?.focus();
          }}><Icon size={20} aria-hidden="true" />{title}</button>;
      })}
    </div>
    {faqGroups.map(({ id, items }, index) => <div key={id} className="mh-faq-panel" id={'faq-'+id} role="tabpanel" aria-labelledby={'tab-'+id} hidden={active !== index}>
      {items.map(({ title, body }) => <details key={title}><summary>{title}</summary><div className="mh-help-copy"><SupportBlocks body={body} /></div></details>)}
    </div>)}
    <div className="mh-help-cta"><p>{faqContact}</p><Link className="btn" href="/contact#gui-thac-mac">Liên hệ Miên Hương</Link></div>
  </section>;
}

import type { Metadata } from 'next';
import { FaqTabs } from '@/components/faq-tabs';
import { faqIntroduction } from '@/lib/support-content';

export const metadata: Metadata = { title: 'Câu hỏi thường gặp' };

export default function FAQ() {
  return <>
    <header className="mh-page-hero"><h1>Câu hỏi thường gặp</h1><p>{faqIntroduction}</p></header>
    <FaqTabs />
  </>;
}

import { getLocale, serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { FaqTabs } from '@/components/faq-tabs';
import { englishFaqIntroduction } from '@/lib/support-content-en';
import { faqIntroduction } from '@/lib/support-content';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Câu hỏi thường gặp') };
}

export default async function FAQ() {
  const t = await serverText();
  return <>
    <header className="mh-page-hero"><h1>{t("Câu hỏi thường gặp")}</h1><p>{(await getLocale()) === "en" ? englishFaqIntroduction : faqIntroduction}</p></header>
    <FaqTabs />
  </>;
}

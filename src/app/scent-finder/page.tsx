import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { ScentFinder } from '@/components/scent-finder';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Tìm mùi phù hợp'), description: t('Trả lời vài câu để tìm mùi hương phù hợp với sở thích và không gian của bạn.') };
}

export default async function Finder() {
  const t = await serverText();
  return <><section className="page-hero"><h1>{t("Tìm mùi hương của bạn")}</h1><p>{t("Chọn theo sở thích, không gian và mùi bạn muốn tránh.")}</p></section><section className="container section"><ScentFinder/></section></>;
}

import type { Metadata } from 'next';
import { ScentFinder } from '@/components/scent-finder';

export const metadata: Metadata = { title: 'Tìm mùi phù hợp', description: 'Trả lời vài câu để tìm mùi hương phù hợp với sở thích và không gian của bạn.' };

export default function Finder() {
  return <><section className="page-hero"><h1>Tìm mùi hương của bạn</h1><p>Chọn theo sở thích, không gian và mùi bạn muốn tránh.</p></section><section className="container section"><ScentFinder/></section></>;
}

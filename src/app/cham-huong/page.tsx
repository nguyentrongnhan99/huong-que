import type { Metadata } from 'next';
import { DiscoveryBuilder } from '@/components/discovery-builder';
import { products } from '@/lib/mien-huong';
import { toSampleSlug } from '@/lib/studio';

export const metadata: Metadata = { title: 'Chạm Hương · Bộ thử mùi' };

export default async function DiscoveryPage({ searchParams }: { searchParams: Promise<{scent?:string;scents?:string;edit?:string}> }) {
  const query = await searchParams;
  const scents = products.filter(product => product.available && product.mini);
  const requested = (typeof query.scents==='string' ? query.scents : typeof query.scent==='string'? query.scent : '').slice(0,400).split(',').filter(Boolean);
  const initial = [...new Set(requested.map(id=>scents.some(scent=>scent.slug===id)?id:toSampleSlug(id)).filter((id):id is string=>!!id))].slice(0,3);
  return <><section className="page-hero"><h1>Chạm Hương</h1><p>Ba cây nến sáp trắng, mỗi cây 20 g. Chọn ba mùi khác nhau để thử trong không gian của bạn.</p></section>
    <section className="container section"><DiscoveryBuilder key={initial.join(',')} scents={scents} initial={initial} missing={requested.length>initial.length} editId={typeof query.edit==='string'?query.edit:undefined}/></section></>;
}

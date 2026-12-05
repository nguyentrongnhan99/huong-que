import type { Metadata } from 'next';
import { DiscoveryBuilder } from '@/components/discovery-builder';
import { allProducts } from '@/lib/mien-huong';
import Image from 'next/image';
import { toSampleSlug } from '@/lib/studio';

export const metadata: Metadata = { title: 'Chạm Hương · Bộ thử mùi' };

export default async function DiscoveryPage({ searchParams }: { searchParams: Promise<{scent?:string;scents?:string;edit?:string}> }) {
  const query = await searchParams;
  const scents = allProducts.filter(product => product.available && product.mini);
  const requested = (typeof query.scents==='string' ? query.scents : typeof query.scent==='string'? query.scent : '').slice(0,400).split(',').filter(Boolean);
  const initial = [...new Set(requested.map(id=>scents.some(scent=>scent.slug===id)?id:toSampleSlug(id)).filter((id):id is string=>!!id))].slice(0,3);
  return <><section className="page-hero feedback-hero"><h1><Image src="/mien-huong/cham-huong.webp" alt="Chạm Hương" width={480} height={150} priority/></h1><h2>Newbie chọn nến thơm? Để Chạm Hương dẫn đường!</h2><p>Ba cây nến sáp trắng 20 g, ba mùi hương để bạn khám phá.</p><a className="btn" href="#chon-mui">Khám phá ngay</a></section>
    <section className="container section"><DiscoveryBuilder key={initial.join(',')} scents={scents} initial={initial} missing={requested.length>initial.length} editId={typeof query.edit==='string'?query.edit:undefined}/></section></>;
}

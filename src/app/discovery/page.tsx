import type { Metadata } from 'next';
import { DiscoveryBuilder } from '@/components/discovery-builder';
import { products } from '@/lib/mien-huong';

export const metadata: Metadata = { title: 'Chạm Hương · Bộ thử mùi', description: 'Chọn ba cây nến nhỏ để khám phá mùi hương Miên Hương trong không gian của bạn.' };

export default async function DiscoveryPage({ searchParams }: { searchParams: Promise<{ scents?: string }> }) {
  const { scents: requested } = await searchParams;
  const scents = products.filter(product => product.available && product.mini);
  const initial = typeof requested === 'string' && requested.length <= 400
    ? [...new Set(requested.split(','))].filter(slug => scents.some(scent => scent.slug === slug)).slice(0, 3)
    : [];
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow-light">Discovery Kit</span>
        <h1>Chạm Hương</h1>
        <p>Ba cây nến nhỏ, ba mùi hương riêng. Hãy thử trong không gian của bạn để tìm ra mùi mình muốn giữ lại.</p>
      </section>
      <section className="container section">
        <DiscoveryBuilder key={initial.join(',')} scents={scents} initial={initial} />
      </section>
    </>
  );
}

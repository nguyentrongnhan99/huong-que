import type { Metadata } from 'next';
import Link from 'next/link';
import { CollectionCard } from '@/components/collection-card';
import { ShopCatalog, type CatalogFilters } from '@/components/shop-catalog';
import { collections, originalProducts, products } from '@/lib/mien-huong';
import { catalogFamilies } from '@/lib/scent-profile';
import styles from '@/components/catalog.module.css';

export const metadata: Metadata = { title: 'Gửi Hương', description: 'Khám phá nến nguyên bản và các bộ sưu tập Miên Hương.' };

export default async function CollectionsPage({searchParams}:{searchParams:Promise<CatalogFilters & {view?: string}>}) {
  const query = await searchParams;
  const original = query.view==='original';
  const initial: CatalogFilters = {
    q: typeof query.q==='string'?query.q.slice(0,120):'',
    collection: !original && collections.some(item=>item.slug===query.collection)?query.collection:'',
    family: catalogFamilies.some(item=>item===query.family)?query.family:'',
  };
  return <>
    <section className="page-hero"><h1>Gửi Hương</h1><p>Nến thơm nguyên bản và những hương phối sẵn từ bốn miền ký ức.</p></section>
    <section className="container section">
      <nav className="feedback-tabs" aria-label="Danh mục Gửi Hương">
        <Link href="/collections?view=original" aria-current={original?'page':undefined}>Nến nguyên bản</Link>
        <Link href="/collections" aria-current={!original?'page':undefined}>Bộ sưu tập</Link>
      </nav>
      <ShopCatalog key={JSON.stringify([original,initial])} products={original?originalProducts:products} initial={initial}/>
    </section>
    {!original && <section className={'container section '+styles.collectionGrid} aria-label="Các bộ sưu tập">{collections.map(collection=><CollectionCard key={collection.slug} collection={collection}/>)}</section>}
  </>;
}

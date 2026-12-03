import type { Metadata } from 'next';
import Link from 'next/link';
import { CollectionCard } from '@/components/collection-card';
import { ShopCatalog, type CatalogFilters } from '@/components/shop-catalog';
import { collections, products } from '@/lib/mien-huong';
import { scentFamilies } from '@/lib/scent-profile';
import styles from '@/components/catalog.module.css';

export const metadata: Metadata = { title: 'Bộ sưu tập', description: 'Khám phá và lọc các mẫu nến Gửi Hương theo mùi, bộ sưu tập và dịp.' };

export default async function CollectionsPage({searchParams}:{searchParams:Promise<CatalogFilters>}) {
  const query=await searchParams;
  const initial:CatalogFilters = {
    q:typeof query.q==='string'?query.q.slice(0,120):'',
    collection:collections.some(item=>item.slug===query.collection)?query.collection:'',
    family:scentFamilies.some(item=>item===query.family)?query.family:'',
    occasion:['gift','self'].includes(query.occasion??'')?query.occasion:'',
  };
  return <>
    <section className="page-hero"><h1>Bộ sưu tập Gửi Hương</h1><p>Bốn miền ký ức, từ nếp nhà và góc phố đến hương bốn mùa và ngày Tết.</p><Link className="text-link" href="/scent-finder">Tìm mùi phù hợp</Link></section>
    <section className="container section"><ShopCatalog key={JSON.stringify(initial)} products={products} initial={initial}/></section>
    <section className={'container section '+styles.collectionGrid} aria-label="Các bộ sưu tập">{collections.map(collection=><CollectionCard key={collection.slug} collection={collection}/>)}</section>
  </>;
}

import type { Metadata } from 'next';
import { CollectionCard } from '@/components/collection-card';
import { collections } from '@/lib/mien-huong';
import styles from '@/components/catalog.module.css';

export const metadata: Metadata = { title: 'Bộ sưu tập', description: 'Bốn bộ sưu tập nến thơm kể chuyện Việt qua mái nhà, bốn mùa, góc phố và ngày Tết.' };

export default function CollectionsPage() {
  return (
    <>
      <section className="page-hero"><span className="eyebrow-light">Gửi Hương · Nến bộ sưu tập</span><h1>Bốn miền ký ức</h1><p>Từ nếp nhà đến một góc phố, từ hương bốn mùa đến ngày Tết đoàn viên. Mỗi bộ sưu tập giữ lại một phần đời sống Việt trong chiếc hũ gốm.</p></section>
      <section className={`container section ${styles.collectionGrid}`} aria-label="Các bộ sưu tập">{collections.map(collection => <CollectionCard key={collection.slug} collection={collection} />)}</section>
    </>
  );
}

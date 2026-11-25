import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ShopCatalog } from '@/components/shop-catalog';
import { getCollection, products } from '@/lib/mien-huong';
import styles from '@/components/catalog.module.css';

export const metadata: Metadata = { title: 'Cửa hàng Gửi Hương', description: 'Khám phá 16 mẫu nến thơm của Miên Hương qua bốn bộ sưu tập kể chuyện ký ức Việt.' };

type ShopProps = { searchParams: Promise<{ q?: string | string[]; collection?: string | string[] }> };

export default async function Shop({ searchParams }: ShopProps) {
  const filters = await searchParams;
  const initialQuery = typeof filters.q === 'string' ? filters.q.slice(0, 120) : '';
  const selectedCollection = typeof filters.collection === 'string' ? getCollection(filters.collection) : undefined;
  return (
    <>
      <section className="page-hero"><span className="eyebrow-light">Gửi Hương · Nến bộ sưu tập</span><h1>Cửa hàng</h1><p>Một mái nhà, một mùa đi qua, một góc phố hay một ngày trở về. Chọn mùi hương gợi đúng điều bạn đang nhớ.</p></section>
      <section className="container section">
        <ShopCatalog key={`${initialQuery}|${selectedCollection?.slug ?? ''}`} products={products} initialQuery={initialQuery} initialCollection={selectedCollection?.slug} />
        <aside className={styles.callout}><div><h2>Muốn làm quen với mùi trước?</h2><p>Chọn ba cây nến nhỏ, mỗi cây một mùi, trong bộ Chạm Hương.</p></div><Link href="/discovery" className="btn">Tạo bộ thử mùi <ArrowUpRight size={16} aria-hidden="true" /></Link></aside>
      </section>
    </>
  );
}

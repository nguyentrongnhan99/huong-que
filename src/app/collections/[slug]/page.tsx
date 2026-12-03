import type { Metadata } from 'next';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { CatalogBreadcrumb, CollectionCard } from '@/components/collection-card';
import { ProductCard } from '@/components/product-card';
import { collections, getCollection, products } from '@/lib/mien-huong';
import styles from '@/components/catalog.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  return { title: collection?.name ?? 'Bộ sưu tập', description: collection?.description };
}

export default async function CollectionPage({ params }: PageProps) {
  const collection = getCollection((await params).slug);
  if (!collection) notFound();
  const items = products.filter(product => product.collection === collection.slug);
  return (
    <>
      <div className="container"><CatalogBreadcrumb><Link href="/collections">Bộ sưu tập</Link><span aria-current="page">{collection.name}</span></CatalogBreadcrumb></div>
      <section className={styles.collectionHero} style={{ backgroundColor: collection.color }}>
        <div className={styles.collectionHeroImage}><Image src={collection.image} alt="" fill unoptimized preload sizes="(max-width: 760px) 100vw, 52vw" /></div>
        <div className={styles.collectionHeroCopy}><span className={styles.kicker}>Gửi Hương · Bộ sưu tập</span><h1>{collection.name}</h1><p className={styles.heroConcept}>{collection.concept}</p><p>{collection.description}</p><p className={styles.keywords}>{collection.emotions}</p></div>
      </section>
      <section className="container section" aria-labelledby="collection-candles">
        <header className="section-head"><div><span className="eyebrow-light">{items.length} câu chuyện · 180 g</span><h2 id="collection-candles">Nến trong bộ sưu tập</h2></div></header>
        <div className={styles.productGrid}>{items.map(product => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <section className="container section" aria-labelledby="other-collections">
        <header className="section-head"><h2 id="other-collections">Ghé những miền ký ức khác</h2><Link className={`text-link ${styles.arrowLink}`} href="/collections">Tất cả bộ sưu tập <ArrowUpRight size={16} aria-hidden="true" /></Link></header>
        <div className={styles.relatedCollections}>{collections.filter(other => other.slug !== collection.slug).map(other => <CollectionCard key={other.slug} collection={other} />)}</div>
      </section>
    </>
  );
}

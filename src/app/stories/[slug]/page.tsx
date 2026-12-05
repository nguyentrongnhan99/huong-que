import type { Metadata } from 'next';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { CatalogBreadcrumb } from '@/components/collection-card';
import { getCollection, getProduct, allProducts } from '@/lib/mien-huong';
import { collectionStories } from '@/lib/scent-editorial';
import styles from '@/components/catalog.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product ? `Chuyện của hương · ${product.name}` : 'Chuyện của hương', description: product?.description };
}

export default async function ScentStoryPage({ params }: PageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const collection = getCollection(product.collection);
  return (
    <>
      <div className="container"><CatalogBreadcrumb><Link href="/stories">Chuyện của hương</Link><span aria-current="page">{product.name}</span></CatalogBreadcrumb></div>
      <section className={`container section ${styles.storyDetail}`}>
        <figure className={styles.storyDetailImage}><Image src={product.images.find(image => image.kind === 'lifestyle')?.src ?? product.image} alt="Ảnh minh họa bối cảnh câu chuyện" fill unoptimized preload sizes="(max-width: 760px) 100vw, 47vw" /></figure>
        <article className={styles.storyDetailCopy}>
          <span className={styles.kicker}><BookOpen size={16} aria-hidden="true" /> QR câu chuyện Miên Hương · {collection?.name ?? 'Hương nguyên bản'}</span>
          <h1>{product.name}</h1>
          <p className={styles.storyIntro}>{product.description}</p>
          <h2>Nguồn cảm hứng</h2>
          {(collectionStories[product.slug] ?? product.story).split('\n\n').map(paragraph=><p key={paragraph}>{paragraph}</p>)}
          <blockquote>{product.meaning}</blockquote>
          <div className={styles.actions}><Link className="btn" href={`/product/${product.slug}`}>Xem mẫu nến <ArrowUpRight size={16} aria-hidden="true" /></Link><Link className="text-link" href={product.collection ? `/stories#${product.collection}` : '/stories'}>Khám phá thêm chuyện của hương</Link></div>
        </article>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { collections, products } from '@/lib/mien-huong';
import { collectionStories, storyIntroduction } from '@/lib/scent-editorial';
import styles from '@/components/catalog.module.css';

export const metadata: Metadata = { title: 'Chuyện của hương', description: 'Mười sáu ký ức Việt từ thư viện mùi hương của Miên Hương.' };

export default function ScentsPage() {
  return (
    <>
      <section className="page-hero feedback-story-intro"><h1>Chuyện của Hương</h1><h2>{storyIntroduction.title}</h2>{storyIntroduction.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>
      <nav className={`container ${styles.storyNavigation}`} aria-label="Chủ đề câu chuyện">{collections.map(collection => <a key={collection.slug} className="text-link" href={`#${collection.slug}`}>{collection.name}</a>)}</nav>
      {collections.map(collection => (
        <section className={`container section ${styles.storySection}`} id={collection.slug} key={collection.slug}>
          <header className="section-head"><div><span className="eyebrow-light">Bộ sưu tập</span><h2>{collection.name}</h2><p>{collection.concept}</p></div><Link href={`/collections/${collection.slug}`} className={`text-link ${styles.arrowLink}`}>Xem bộ sưu tập <ArrowUpRight size={15} aria-hidden="true" /></Link></header>
          {collectionStories[collection.slug]?.split('\n\n').map(paragraph=><p className="feedback-story-description" key={paragraph}>{paragraph}</p>)}
          <div className={styles.storyGrid}>{products.filter(product => product.collection === collection.slug).map(product => (
            <article className={styles.storyCard} key={product.slug}>
              <Link href={product.storyUrl} className={styles.storyImage} aria-hidden="true" tabIndex={-1}><Image src={product.images.find(image => image.kind === 'lifestyle')?.src ?? product.image} alt="" fill unoptimized sizes="(max-width: 520px) 100vw, 33vw" /></Link>
              <div><p className={styles.kicker}>{product.scent}</p><h3><Link href={product.storyUrl}>{product.name}</Link></h3><p>{product.meaning}</p><Link href={product.storyUrl} className={`text-link ${styles.arrowLink}`} aria-label={`Đọc chuyện ${product.name}`}>Đọc câu chuyện <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
            </article>
          ))}</div>
        </section>
      ))}
    </>
  );
}

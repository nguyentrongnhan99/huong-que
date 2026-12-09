'use client';

import { useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { StoreImage as Image } from '@/components/store-image';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { products, type ScentCollection } from '@/lib/mien-huong';
import styles from './catalog.module.css';

export function CollectionCard({ collection }: { collection: ScentCollection }) {
  const t = useText();
  const items = products.filter(product => product.collection === collection.slug);
  const prices = items.map(product => product.price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);

  return (
    <article className={styles.collectionCard}>
      <Link href={`/collections/${collection.slug}`} className={styles.collectionImage} tabIndex={-1} aria-hidden="true" style={{ backgroundColor: collection.color }}>
        <Image src={collection.image} alt="" fill unoptimized sizes="(max-width: 670px) 100vw, 50vw" />
      </Link>
      <div className={styles.collectionInfo}>
        <div className={styles.collectionMeta}><span>{items.length}{" " + t("mùi hương")}</span><span>{low === high ? formatPrice(low) : `${formatPrice(low)} – ${formatPrice(high)}`}</span></div>
        <h3>{collection.name}</h3>
        <p>{t(collection.concept)}</p>
        <Link className={`text-link ${styles.arrowLink}`} href={`/collections/${collection.slug}`}>{t("Khám phá bộ sưu tập") + " "}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}

export function CatalogBreadcrumb({ children }: { children: React.ReactNode }) {
  const t = useText();
  return <nav aria-label={t("Đường dẫn")} className={styles.crumb}><Link href="/">{t("Trang chủ")}</Link><ArrowDownRight size={13} aria-hidden="true" />{children}</nav>;
}

import Link from 'next/link';
import { StoreImage as Image } from '@/components/store-image';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { getCollection, type SignatureProduct } from '@/lib/mien-huong';
import styles from './catalog.module.css';

export function ProductCard({ product }: { product: SignatureProduct }) {
  const collection = getCollection(product.collection);
  return (
    <article className={styles.productCard}>
      <Link href={`/product/${product.slug}`} className={styles.productImage} tabIndex={-1} aria-hidden="true">
        <Image src={product.image} alt="" fill unoptimized sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw" />
        <span className={styles.imageNote}>Ảnh minh họa</span>
      </Link>
      <div className={styles.productInfo}>
        <p className={styles.kicker}>{collection?.name} · {product.weight} g</p>
        <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.priceRow}>
          <strong>{formatPrice(product.price)}</strong>
          <Link className={`text-link ${styles.arrowLink}`} href={`/product/${product.slug}`} aria-label={`Xem chi tiết ${product.name}`}>Xem chi tiết <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}

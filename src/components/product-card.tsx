'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addToCart, readyCandleItem } from '@/lib/cart';
import { demoEvent } from '@/lib/demo-events';
import Link from 'next/link';
import { StoreImage as Image } from '@/components/store-image';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { getCollection, type SignatureProduct } from '@/lib/mien-huong';
import styles from './catalog.module.css';

export function ProductCard({ product }: { product: SignatureProduct }) {
  const router = useRouter();
  const [status,setStatus] = useState('');
  function purchase(checkout: boolean) {
    try {
      addToCart(readyCandleItem(product));
      demoEvent('cart_add');
      if (checkout) router.push('/checkout');
      else window.dispatchEvent(new Event('mien-huong-open-cart'));
    } catch { setStatus('Chưa thể thêm sản phẩm vào giỏ.'); }
  }
  const collection = getCollection(product.collection);
  return (
    <article className={styles.productCard}>
      <Link href={`/product/${product.slug}`} className={styles.productImage} tabIndex={-1} aria-hidden="true">
        <Image src={product.image} alt="" fill unoptimized sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw" />
        <span className={styles.imageNote}>Ảnh minh họa</span>
      </Link>
      <div className={styles.productInfo}>
        <p className={styles.kicker}>{collection?.name ?? 'Hương nguyên bản'} · {product.weight} g</p>
        <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.priceRow}>
          <strong>{formatPrice(product.price)}</strong>
          <Link className={`text-link ${styles.arrowLink}`} href={`/product/${product.slug}`} aria-label={`Xem chi tiết ${product.name}`}>Xem chi tiết <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className="feedback-card-actions">
          <button type="button" className="btn" disabled={!product.available} onClick={()=>purchase(false)}>Thêm vào giỏ</button>
          <button type="button" className="btn btn-outline" disabled={!product.available} onClick={()=>purchase(true)}>Mua ngay</button>
        </div>
        {status && <p role="alert">{status}</p>}
      </div>
    </article>
  );
}

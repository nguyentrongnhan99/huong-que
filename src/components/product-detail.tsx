'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Minus, Plus, QrCode, ShoppingBag } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { addToCart } from '@/lib/cart';
import { formatPrice } from '@/lib/data';
import { getCollection, products, type SignatureProduct } from '@/lib/mien-huong';
import { getPackaging, packagingOptions } from '@/lib/packaging';
import { CatalogBreadcrumb } from './collection-card';
import { ProductCard } from './product-card';
import { WishlistButton } from './wishlist';
import { ProductReviews } from './product-reviews';
import styles from './catalog.module.css';

const galleryLabels = { vessel: 'Hũ nến', packaging: 'Bao bì', lifestyle: 'Bối cảnh' } as const;
const galleryTabs = ['vessel', 'packaging', 'lifestyle'] as const;
const noteLabels = ['Nốt đầu', 'Nốt giữa', 'Nốt cuối'];
const getServerOrigin = () => process.env.NEXT_PUBLIC_SITE_URL || 'https://huong-que-sigma.vercel.app';
const getClientOrigin = () => window.location.origin;
const subscribe = () => () => {};

const specifications = [
  ['Sáp', 'Sáp đậu nành · 180 g'], ['Hũ', 'Gốm tráng men chịu nhiệt'], ['Bấc', 'Cotton'],
  ['Lòng hũ dự kiến', 'Đường kính 7–8 cm · cao khoảng 10 cm'], ['Dung tích dự kiến', '260–270 ml'],
  ['Thời gian cháy ước tính', '35–40 giờ'], ['Không gian lan tỏa dự kiến', '15–20 m²'],
  ['Lưu hương sau khi tắt dự kiến', '3–4 giờ'],
];

export function ProductDetail({ product }: { product: SignatureProduct }) {
  const [quantity, setQuantity] = useState(1);
  const [packaging, setPackaging] = useState('standard');
  const [gallery, setGallery] = useState<(typeof galleryTabs)[number]>('vessel');
  const [status, setStatus] = useState('');
  const router = useRouter();
  const origin = useSyncExternalStore(subscribe, getClientOrigin, getServerOrigin);
  const collection = getCollection(product.collection);
  const related = products.filter(item => item.collection === product.collection && item.slug !== product.slug).slice(0, 3);
  const currentImage = product.images.find(image => image.kind === gallery);
  const activePackaging = getPackaging(packaging) ?? packagingOptions[0];
  const unitPrice = product.price + activePackaging.price;

  function purchase(goToCheckout: boolean) {
    addToCart({
      id: `signature-${product.slug}-${packaging}`,
      name: product.name,
      price: unitPrice,
      image: product.image,
      detail: `${product.weight} g · ${activePackaging.name}`,
      selection: { kind: 'signature', slug: product.slug, packaging },
    }, quantity);
    if (goToCheckout) router.push('/checkout');
    else setStatus(`Đã thêm ${quantity} sản phẩm vào giỏ.`);
  }

  return (
    <div className="container">
      <CatalogBreadcrumb><Link href="/shop">Cửa hàng</Link>{collection && <Link href={`/collections/${collection.slug}`}>{collection.name}</Link>}<span aria-current="page">{product.name}</span></CatalogBreadcrumb>
      <section className={styles.detailTop}>
        <div className={styles.gallery}>
          <figure className={styles.galleryFigure}>
            {currentImage ? <Image src={currentImage.src} alt={currentImage.alt} fill unoptimized sizes="(max-width: 760px) 100vw, 48vw" preload={gallery === 'vessel'} /> : (
              <div className={styles.packagingConcept} style={{ backgroundColor: collection?.color }} role="img" aria-label={`Minh họa ${activePackaging.name} của Miên Hương`}>
                <div className={styles.packageBox} data-package={packaging}><span>Miên Hương</span><small>{collection?.name}</small><span>{product.name}</span></div>
              </div>
            )}
            <figcaption>{gallery === 'packaging' ? `Minh họa ${activePackaging.name.toLocaleLowerCase('vi')}` : 'Ảnh minh họa'}</figcaption>
          </figure>
          <div className={styles.galleryTabs} aria-label="Chọn hình xem trước">{galleryTabs.map(key => <button type="button" key={key} aria-pressed={gallery === key} onClick={() => setGallery(key)}>{galleryLabels[key]}</button>)}</div>
        </div>
        <div className={styles.purchase}>
          {collection && <Link className={styles.kicker} href={`/collections/${collection.slug}`}>{collection.name} · Gửi Hương</Link>}
          <h1>{product.name}</h1>
          <p className={styles.storyIntro}>{product.description}</p>
          <div className={styles.detailPrice}><strong>{formatPrice(unitPrice)}</strong><span>{product.weight} g · Giá giới thiệu</span></div>
          <fieldset className={styles.packageOptions}>
            <legend>Chọn bao bì</legend>
            {product.packaging.map(id => {
              const option = getPackaging(id);
              if (!option) return null;
              return <label key={id}><input type="radio" name="packaging" checked={packaging === id} onChange={() => { setPackaging(id); setGallery('packaging'); setStatus(''); }} /><span>{option.name}<small>{option.description}</small></span><span>{option.price ? `+${formatPrice(option.price)}` : 'Đã bao gồm'}</span></label>;
            })}
          </fieldset>
          <div className={styles.purchaseControls}>
            <div className={styles.quantity} role="group" aria-label="Số lượng">
              <button type="button" aria-label="Giảm số lượng" disabled={quantity <= 1} onClick={() => { setQuantity(quantity - 1); setStatus(''); }}><Minus size={16} /></button><output aria-live="polite">{quantity}</output><button type="button" aria-label="Tăng số lượng" disabled={quantity >= 99} onClick={() => { setQuantity(quantity + 1); setStatus(''); }}><Plus size={16} /></button>
            </div>
            {quantity > 1 && <span>Tạm tính <strong>{formatPrice(unitPrice * quantity)}</strong></span>}
          </div>
          <WishlistButton slug={product.slug} />
          <div className={styles.actions}><button type="button" className="btn" onClick={() => purchase(false)} disabled={!product.available}><ShoppingBag size={17} aria-hidden="true" /> Thêm vào giỏ</button><button type="button" className="btn btn-outline" onClick={() => purchase(true)} disabled={!product.available}>Mua ngay <ArrowUpRight size={17} aria-hidden="true" /></button></div>
          {!product.available && <p>Hiện chưa có sẵn.</p>}
          {status && <p className={styles.added} role="status">{status} <Link className="text-link" href="/cart">Xem giỏ hàng</Link></p>}
          {product.mini && <p className={styles.miniLink}>Muốn thử trước? <Link className="text-link" href={`/discovery?scents=${product.slug}`}>Chọn mùi này trong bộ Chạm Hương</Link>.</p>}
        </div>
      </section>
      <section className={styles.notesSection} aria-labelledby="notes-heading">
        <h2 id="notes-heading">Chân dung mùi hương</h2>
        <dl>{product.notes.map((note, i) => <div key={noteLabels[i]}><dt>{noteLabels[i]}</dt><dd>{note}</dd></div>)}</dl>
      </section>
      <section className={styles.storyAndQR} aria-labelledby="product-story">
        <div><span className={styles.kicker}>Chuyện của hương</span><h2 id="product-story">{product.name}</h2><p>{product.story}</p><blockquote>{product.meaning}</blockquote></div>
        <div className={styles.qrPanel}><span className={styles.kicker}><QrCode size={17} aria-hidden="true" /> QR câu chuyện Miên Hương</span><QRCodeSVG value={new URL(product.storyUrl, origin).href} size={140} marginSize={4} title={`Mã QR câu chuyện ${product.name}`} /><Link className={`text-link ${styles.arrowLink}`} href={product.storyUrl}>Đọc câu chuyện <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </section>
      <section className={styles.specs}>
        <div><h2>Hũ gốm và quy cách</h2><p>Hũ dáng trụ thành thẳng, nắp gốm phẳng và bề mặt men bóng. Mẫu này dùng men {product.jarColor.toLocaleLowerCase('vi')} với họa tiết {product.jarPattern.toLocaleLowerCase('vi')}.</p><dl>{specifications.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl><p className={styles.footnote}>Các thông số ước tính có thể thay đổi sau khi thử nghiệm sản phẩm.</p></div>
        <div><h2>Sử dụng và bảo quản</h2><ul><li>Cắt bấc còn khoảng 6 mm trước mỗi lần thắp.</li><li>Đặt hũ trên mặt phẳng chịu nhiệt, tránh gió lùa và vật dễ bắt lửa.</li><li>Quan sát nến trong suốt thời gian thắp. Để xa trẻ em và thú cưng.</li><li>Chờ hũ nguội rồi mới di chuyển hoặc đậy nắp. Bảo quản ở nơi khô, mát, tránh nắng trực tiếp.</li></ul></div>
      </section>
      <ProductReviews slug={product.slug} />
      {related.length > 0 && <section className="section" aria-labelledby="related-candles"><header className="section-head"><h2 id="related-candles">Cùng miền ký ức</h2>{collection && <Link className="text-link" href={`/collections/${collection.slug}`}>Xem {collection.name}</Link>}</header><div className={styles.productGrid}>{related.map(item => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </div>
  );
}

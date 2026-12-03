'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Minus, Plus, QrCode, ShoppingBag } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { addToCart, type CartItem } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { demoEvent } from '@/lib/demo-events';
import { intensityLabels, scentProfile } from '@/lib/scent-profile';
import { formatPrice } from '@/lib/data';
import { getCollection, products, type SignatureProduct } from '@/lib/mien-huong';
import { getPackaging, packagingOptions } from '@/lib/packaging';
import { CatalogBreadcrumb } from './collection-card';
import { ProductCard } from './product-card';
import { ProductReviews } from './product-reviews';
import styles from './catalog.module.css';

const galleryLabels = { vessel: 'Hũ nến', packaging: 'Bao bì', lifestyle: 'Bối cảnh' } as const;
const galleryTabs = ['vessel', 'packaging', 'lifestyle'] as const;
const noteLabels = ['Nốt đầu', 'Nốt giữa', 'Nốt cuối'];
const getServerOrigin = () => process.env.NEXT_PUBLIC_SITE_URL || 'https://huong-que-sigma.vercel.app';
const getClientOrigin = () => window.location.origin;
const subscribe = () => () => {};

export function ProductDetail({ product, editId }: { product: SignatureProduct; editId?: string }) {
  const cart = useCart();
  if (editId && !cart) return <p className="container section">Đang mở sản phẩm trong giỏ…</p>;
  const item = cart?.find(item => item.id === editId && item.selection?.kind === 'signature' && item.selection.slug === product.slug);
  if (editId && !item) return <p className="container section">Không tìm thấy sản phẩm trong giỏ. <Link href="/cart">Về giỏ</Link></p>;
  return <ProductPurchase key={editId ?? product.slug} product={product} item={item}/>;
}

function ProductPurchase({product,item}:{product:SignatureProduct;item?:CartItem}) {
  const original = item?.selection?.kind==='signature'?item.selection:undefined;
  const [quantity, setQuantity] = useState(item?.quantity ?? 1);
  const [packaging, setPackaging] = useState(original?.packaging ?? 'standard');
  const [message,setMessage] = useState(original?.message??'');
  const [gallery, setGallery] = useState<(typeof galleryTabs)[number]>('vessel');
  const [status, setStatus] = useState('');
  const router = useRouter();
  const origin = useSyncExternalStore(subscribe, getClientOrigin, getServerOrigin);
  const collection = getCollection(product.collection);
  const related = products.filter(item => item.collection === product.collection && item.slug !== product.slug).slice(0, 3);
  const currentImage = product.images.find(image => image.kind === gallery);
  const activePackaging = getPackaging(packaging) ?? packagingOptions[0];
  const unitPrice = product.price + activePackaging.price;
  const profile = scentProfile(product.slug);

  useEffect(()=>{demoEvent('view_product');},[product.slug]);

  function purchase(goToCheckout: boolean) {
    try {
      addToCart({
        id: message.trim() ? 'signature-'+crypto.randomUUID() : `signature-${product.slug}-${packaging}`,
        name: product.name,
        price: unitPrice,
        image: product.image,
        detail: `${product.weight} g · ${activePackaging.name}`,
        selection: { kind: 'signature', slug: product.slug, packaging, message:message.trim()||undefined },
      }, quantity,item?.id);
    } catch {
      setStatus('Chưa lưu được thay đổi. Vui lòng kiểm tra lại giỏ hàng.');
      return;
    }
    demoEvent('cart_add');
    if(item){router.push('/cart');return;}
    if (goToCheckout) router.push('/checkout');
    else { setStatus(`Đã thêm ${quantity} sản phẩm vào giỏ.`);window.dispatchEvent(new Event('mien-huong-open-cart')); }
  }

  return (
    <div className="container">
      <CatalogBreadcrumb><Link href="/collections">Cửa hàng</Link>{collection && <Link href={`/collections/${collection.slug}`}>{collection.name}</Link>}<span aria-current="page">{product.name}</span></CatalogBreadcrumb>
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
          <div className={styles.detailPrice}><strong>{formatPrice(unitPrice)}</strong><span>{product.weight} g · Sáp trắng · Giá mô phỏng</span></div>
          <p>{profile.family} · Độ đậm {intensityLabels[profile.intensity].toLowerCase()} <small>(định hướng mùi)</small></p>
          <p>{product.notes.join(' → ')}</p><p>Men {product.jarColor.toLocaleLowerCase('vi')}, họa tiết {product.jarPattern.toLocaleLowerCase('vi')}.</p>
          <fieldset className={styles.packageOptions}>
            <legend>Chọn bao bì</legend>
            {product.packaging.map(id => {
              const option = getPackaging(id);
              if (!option) return null;
              return <label key={id}><input type="radio" name="packaging" checked={packaging === id} onChange={() => { setPackaging(id); setGallery('packaging'); setStatus(''); }} /><span>{option.name}<small>{option.description}</small></span><span>{option.price ? `+${formatPrice(option.price)} · mô phỏng` : 'Đã bao gồm'}</span></label>;
            })}
          </fieldset>
          <div className={styles.purchaseControls}>
            <div className={styles.quantity} role="group" aria-label="Số lượng">
              <button type="button" aria-label="Giảm số lượng" disabled={quantity <= 1} onClick={() => { setQuantity(quantity - 1); setStatus(''); }}><Minus size={16} /></button><output aria-live="polite">{quantity}</output><button type="button" aria-label="Tăng số lượng" disabled={quantity >= 99} onClick={() => { setQuantity(quantity + 1); setStatus(''); }}><Plus size={16} /></button>
            </div>
            {quantity > 1 && <span>Tạm tính <strong>{formatPrice(unitPrice * quantity)}</strong></span>}
          </div>
          <label className="form-stack">Lời nhắn trên thiệp (tùy chọn)<textarea maxLength={200} value={message} onChange={event=>setMessage(event.target.value)}/></label>
          <div className={styles.actions+' v2-pdp-actions'}><button type="button" className="btn" onClick={() => purchase(false)} disabled={!product.available}><ShoppingBag size={17} aria-hidden="true" /> {item?'Cập nhật giỏ':'Thêm vào giỏ'}</button>{!item&&<button type="button" className="btn btn-outline" onClick={() => purchase(true)} disabled={!product.available}>Mua ngay <ArrowUpRight size={17} aria-hidden="true" /></button>}</div>
          {!product.available && <p>Hiện chưa có sẵn.</p>}
          {status && <p className={styles.added} role="status">{status} <Link className="text-link" href="/cart">Xem giỏ hàng</Link></p>}
          <p className={styles.miniLink}><Link className="text-link" href={`/cham-huong?scent=${encodeURIComponent(product.slug)}`}>Thử mùi này</Link> · <Link className="text-link" href={`/studio?scent=${encodeURIComponent(product.slug)}`}>Dệt từ mùi này</Link></p>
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
        <div><h2>Hũ gốm và quy cách</h2><p>Hũ dáng trụ thành thẳng, nắp gốm phẳng, sáp trắng 180 g.</p><h3>Dịp phù hợp</h3><p>{profile.gift?'Gợi ý làm quà hoặc dùng cho mình.':'Gợi ý dùng cho mình.'} Mùi gợi cảm giác {profile.mood.toLowerCase()}.</p><Link href="/policies" className="text-link">Giao hàng và chính sách</Link></div>
        <div><h2>Sử dụng và bảo quản</h2><ul><li>Cắt bấc còn khoảng 6 mm trước mỗi lần thắp.</li><li>Đặt hũ trên mặt phẳng chịu nhiệt, tránh gió lùa và vật dễ bắt lửa.</li><li>Quan sát nến trong suốt thời gian thắp. Để xa trẻ em và thú cưng.</li><li>Chờ hũ nguội rồi mới di chuyển hoặc đậy nắp. Bảo quản ở nơi khô, mát, tránh nắng trực tiếp.</li></ul></div>
      </section>
      <ProductReviews slug={product.slug} />
      {related.length > 0 && <section className="section" aria-labelledby="related-candles"><header className="section-head"><h2 id="related-candles">Cùng miền ký ức</h2>{collection && <Link className="text-link" href={`/collections/${collection.slug}`}>Xem {collection.name}</Link>}</header><div className={styles.productGrid}>{related.map(item => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </div>
  );
}

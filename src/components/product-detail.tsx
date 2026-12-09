'use client';

import { englishEditorial } from '@/lib/english-content';
import { englishProducts } from '@/lib/english-content';
import { useLocale, useText } from '@/components/locale-provider';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { StoreImage as Image } from '@/components/store-image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useLocaleRouter as useRouter } from '@/components/locale-provider';
import { ArrowUpRight, Minus, Plus, QrCode, ShoppingBag } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { addToCart, readyCandleItem, type CartItem } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { demoEvent } from '@/lib/demo-events';
import { intensityLabels, scentProfile } from '@/lib/scent-profile';
import { formatPrice } from '@/lib/data';
import { getCollection, listedProducts, type SignatureProduct } from '@/lib/mien-huong';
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
  const t = useText();
  const cart = useCart();
  if (editId && !cart) return <p className="container section">{t("Đang mở sản phẩm trong giỏ…")}</p>;
  const item = cart?.find(item => item.id === editId && item.selection?.kind === 'signature' && item.selection.slug === product.slug);
  if (editId && !item) return <p className="container section">{t("Không tìm thấy sản phẩm trong giỏ.") + " "}<Link href="/cart">{t("Về giỏ")}</Link></p>;
  return <ProductPurchase key={editId ?? product.slug} product={product} item={item}/>;
}

function ProductPurchase({product,item}:{product:SignatureProduct;item?:CartItem}) {
  const en = useLocale() === "en";
  const t = useText();
  const content = (en && englishProducts[product.slug]) || product;
  const overview = englishEditorial.overview;
  const original = item?.selection?.kind==='signature'?item.selection:undefined;
  const [quantity, setQuantity] = useState(item?.quantity ?? 1);
  const [packaging, setPackaging] = useState(original?.packaging ?? 'standard');
  const [candleName,setCandleName] = useState(original?.candleName??'');
  const [gallery, setGallery] = useState<(typeof galleryTabs)[number]>('vessel');
  const [status, setStatus] = useState('');
  const router = useRouter();
  const origin = useSyncExternalStore(subscribe, getClientOrigin, getServerOrigin);
  const collection = getCollection(product.collection);
  const related = listedProducts.filter(item => item.collection === product.collection && item.slug !== product.slug).slice(0, 3);
  const availableGalleryTabs = galleryTabs.filter(tab => tab === 'packaging' || product.images.some(image => image.kind === tab));
  const currentImage = product.images.find(image => image.kind === gallery);
  const activePackaging = getPackaging(packaging) ?? packagingOptions[0];
  const packagingPhoto = activePackaging.id === 'standard' ? 'ivory' : activePackaging.id === 'gift' ? 'ceramic' : undefined;
  const unitPrice = product.price + activePackaging.price;
  const profile = scentProfile(product.slug);

  useEffect(()=>{demoEvent('view_product');},[product.slug]);

  function purchase(goToCheckout: boolean) {
    try {
      addToCart(readyCandleItem(product, packaging, candleName), quantity, item?.id);
    } catch {
      setStatus('Chưa lưu được thay đổi. Vui lòng kiểm tra lại giỏ hàng.');
      return;
    }
    demoEvent('cart_add');
    if(item){router.push('/cart');return;}
    if (goToCheckout) router.push('/checkout');
    else { setStatus(en ? quantity + " added to your cart." : `Đã thêm ${quantity} sản phẩm vào giỏ.`);window.dispatchEvent(new Event('mien-huong-open-cart')); }
  }

  return (
    <div className="container">
      <CatalogBreadcrumb><Link href="/collections">{t("Gửi Hương")}</Link>{collection ? <Link href={`/collections/${collection.slug}`}>{collection.name}</Link> : <Link href="/collections?view=original">{t("Mùi nguyên bản")}</Link>}<span aria-current="page">{content.name}</span></CatalogBreadcrumb>
      <section className={styles.detailTop}>
        <div className={styles.gallery}>
          <figure className={styles.galleryFigure}>
            {gallery === 'packaging' ? packagingPhoto ? (
              <Image src={`/mien-huong/packaging/${packagingPhoto}.webp`}
                alt={t(activePackaging.name)} fill unoptimized sizes="(max-width: 760px) 100vw, 48vw" />
            ) : (
              <div className={styles.packagingConcept} style={{ backgroundColor: collection?.color }} role="img" aria-label={en ? t(activePackaging.name) : `Minh họa ${activePackaging.name} của Miên Hương`}>
                <div className={styles.packageBox} data-package={packaging}><span>Miên Hương</span><small>{collection?.name}</small><span>{content.name}</span></div>
              </div>
            ) : currentImage && <Image src={currentImage.src} alt={currentImage.alt} fill unoptimized sizes="(max-width: 760px) 100vw, 48vw" preload={gallery === 'vessel'} />}
            <figcaption>{gallery === "packaging" ? (en ? t(activePackaging.name) : `Minh họa ${activePackaging.name.toLocaleLowerCase("vi")}`) : t("Ảnh minh họa")}</figcaption>
          </figure>
          <div className={styles.galleryTabs} aria-label={t("Chọn hình xem trước")}>{availableGalleryTabs.map(key => <button type="button" key={key} aria-pressed={gallery === key} onClick={() => setGallery(key)}>{t(galleryLabels[key])}</button>)}</div>
        </div>
        <div className={styles.purchase}>
          {collection && <Link className={styles.kicker} href={`/collections/${collection.slug}`}>{collection.name}{" " + t("· Gửi Hương")}</Link>}
          <h1>{content.name}</h1>
          <p className={styles.storyIntro}>{content.description}</p>
          <div className={styles.detailPrice}><strong>{formatPrice(unitPrice)}</strong><span>{product.weight}{t("g · Sáp trắng")}</span></div>
          <p>{t(profile.family)} · {t("Độ đậm")} {t(intensityLabels[profile.intensity]).toLowerCase()}</p>
          <p className="feedback-stock">{product.available ? t("Còn hàng") : t("Hết hàng")}</p><p>{en ? `${t(product.jarColor)} glaze, ${t(product.jarPattern)} pattern.` : `Men ${product.jarColor.toLocaleLowerCase("vi")}, họa tiết ${product.jarPattern.toLocaleLowerCase("vi")}.`}</p>
          <fieldset className={styles.packageOptions}>
            <legend>{t("Chọn bao bì")}</legend>
            {product.packaging.map(id => {
              const option = getPackaging(id);
              if (!option) return null;
              return <label key={id}><input type="radio" name="packaging" checked={packaging === id} onChange={() => { setPackaging(id); setGallery('packaging'); setStatus(''); }} /><span>{t(option.name)}<small>{t(option.description)}</small></span><span>{option.price ? `+${formatPrice(option.price)}` : t("Đã bao gồm")}</span></label>;
            })}
          </fieldset>
          <div className={styles.purchaseControls}>
            <div className={styles.quantity} role="group" aria-label={t("Số lượng")}>
              <button type="button" aria-label={t("Giảm số lượng")} disabled={quantity <= 1} onClick={() => { setQuantity(quantity - 1); setStatus(''); }}><Minus size={16} /></button><output aria-live="polite">{quantity}</output><button type="button" aria-label={t("Tăng số lượng")} disabled={quantity >= 99} onClick={() => { setQuantity(quantity + 1); setStatus(''); }}><Plus size={16} /></button>
            </div>
            {quantity > 1 && <output aria-label={t("Thành tiền")}><strong>{formatPrice(unitPrice * quantity)}</strong></output>}
          </div>
          <label className="form-stack">{t("Tên riêng cho nến (tùy chọn)")}<input maxLength={30} value={candleName} onChange={event=>setCandleName(event.target.value)}/></label>
          <div className={styles.actions+' v2-pdp-actions'}><button type="button" className="btn" onClick={() => purchase(false)} disabled={!product.available}><ShoppingBag size={17} aria-hidden="true" /> {item?t("Cập nhật giỏ"):t("Thêm vào giỏ")}</button>{!item&&<button type="button" className="btn btn-outline" onClick={() => purchase(true)} disabled={!product.available}>{t("Mua ngay") + " "}<ArrowUpRight size={17} aria-hidden="true" /></button>}</div>
          {!product.available && <p>{t("Hiện chưa có sẵn.")}</p>}
          {status && <p className={styles.added} role="status">{t(status)} <Link className="text-link" href="/cart">{t("Xem giỏ hàng")}</Link></p>}
          <p className={styles.miniLink}><Link className="text-link" href={`/cham-huong?scent=${encodeURIComponent(product.slug)}`}>{t("Thử mùi này")}</Link> · <Link className="text-link" href={`/studio?scent=${encodeURIComponent(product.slug)}`}>{t("Dệt từ mùi này")}</Link></p>
        </div>
      </section>
      <section className="feedback-product-tabs" aria-label={t("Thông tin sản phẩm")}>
        <details open>
          <summary>{t("Hương thơm")}</summary>
          <p>{content.story}</p>
          <p>{content.description}</p>
          <dl className={styles.notesSection}>{content.notes.map((note, i) => <div key={noteLabels[i]}><dt>{t(noteLabels[i])}</dt><dd>{note}</dd></div>)}</dl>
        </details>
        <details>
          <summary>{en ? overview.title : t("Tổng quan")}</summary>
          {en ? <><p>{overview.intro}</p><h4>{overview.why}</h4><ul>{overview.benefits.map(line => <li key={line}>{line}</li>)}</ul></> : <><p>Nến mang hương thơm lan tỏa trong phòng, tạo cảm giác ấm cúng và gợi nhớ những khoảnh khắc thân thuộc.</p>
          <ul><li>Thời lượng đốt tham khảo từ 25 đến 45 giờ.</li><li>Tinh dầu thơm mang lại sắc hương phong phú.</li><li>Hũ lấy cảm hứng từ gốm Bát Tràng.</li><li>Kèm hộp giấy trang trí. Mẫu hộp thay đổi theo lựa chọn.</li></ul></>}
          <Link className="text-link" href="/policies">{t("Giao hàng và chính sách")}</Link>
        </details>
        <details>
          <summary>{en ? overview.safetyTitle : t("Sử dụng")}</summary>
          {en ? <><p>{overview.safetyIntro}</p><ul>{overview.safety.map(line => <li key={line}>{line}</li>)}</ul></> : <><p>Trước mỗi lần thắp, tỉa bấc còn khoảng 0,6 cm và dọn sạch vụn trên mặt sáp. Đặt nến trên bề mặt chịu nhiệt, ở nơi kín gió và tránh xa đồ dễ bắt lửa.</p>
          <p>Mỗi lần đốt tối đa 4 giờ. Luôn quan sát nến, để xa trẻ em và thú cưng, tắt nến trước khi ra khỏi phòng. Không dùng nước để dập lửa. Đợi sáp đông hoàn toàn trước khi thắp lại, chạm vào hoặc di chuyển nến.</p></>}
        </details>
      </section>
      <section className={styles.storyAndQR} aria-labelledby="product-story">
        <div><span className={styles.kicker}>{t("Chuyện của Hương")}</span><h2 id="product-story">{content.name}</h2><blockquote>{en ? content.description : product.meaning}</blockquote></div>
        <div className={styles.qrPanel}><span className={styles.kicker}><QrCode size={17} aria-hidden="true" />{" " + t("QR câu chuyện Miên Hương")}</span><QRCodeSVG value={new URL(product.storyUrl, origin).href} size={140} marginSize={4} title={t("Mã QR câu chuyện", "Story QR code") + " · " + content.name} /><Link className={`text-link ${styles.arrowLink}`} href={product.storyUrl}>{t("Đọc câu chuyện") + " "}<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </section>
      <ProductReviews slug={product.slug} />
      {related.length > 0 && <section className="section" aria-labelledby="related-candles"><header className="section-head"><h2 id="related-candles">{t("Cùng miền ký ức")}</h2>{collection && <Link className="text-link" href={`/collections/${collection.slug}`}>{t("Xem", "View")} {collection.name}</Link>}</header><div className={styles.productGrid}>{related.map(item => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </div>
  );
}

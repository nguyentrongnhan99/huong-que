'use client';

import { useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useSyncExternalStore } from 'react';
import { Heart } from 'lucide-react';
import { products } from '@/lib/mien-huong';
import { formatPrice } from '@/lib/data';

const key = 'mien-huong-wishlist';
const eventName = 'mien-huong-wishlist-updated';

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(eventName, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(eventName, listener);
  };
}

function useWishlist() {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(key) || '[]', () => '[]');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((slug): slug is string => typeof slug === 'string') : [];
  } catch {
    return [];
  }
}

function toggle(slugs: string[], slug: string) {
  const next = slugs.includes(slug) ? slugs.filter(item => item !== slug) : [...slugs, slug];
  localStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event(eventName));
}

export function WishlistButton({ slug }: { slug: string }) {
  const t = useText();
  const slugs = useWishlist();
  const saved = slugs.includes(slug);
  return <button className="btn btn-outline" type="button" aria-pressed={saved} onClick={() => toggle(slugs, slug)}><Heart size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden />{saved ? t("Đã lưu mùi hương") : t("Lưu mùi hương")}</button>;
}

export function Wishlist() {
  const t = useText();
  const slugs = useWishlist();
  const entries = products.filter(product => slugs.includes(product.slug));
  if (!entries.length) return <div className="commerce-panel"><h2>{t("Chưa lưu mùi hương nào")}</h2><Link className="btn" href="/shop">{t("Khám phá cửa hàng")}</Link></div>;
  return (
    <div className="product-grid">
      {entries.map(product => (
        <article className="product-card" key={product.slug}>
          <Link className="product-photo" href={'/shop/' + product.slug} aria-label={product.name} style={{ backgroundImage: `url('${product.image}')` }} />
          <div className="product-info"><h3><Link href={'/shop/' + product.slug}>{product.name}</Link></h3><p>{formatPrice(product.price)}</p><WishlistButton slug={product.slug} /></div>
        </article>
      ))}
    </div>
  );
}

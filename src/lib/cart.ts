import { pricing } from './pricing';
import { getPackaging, signaturePackagingId } from './packaging';
import { getProduct, type SignatureProduct } from './mien-huong';
import type { StickerPlacement, StudioQrPlacement, WaxLayer } from './studio';

export type CartSelection =
  | { kind: 'signature'; slug: string; packaging: string; candleName?: string; message?: string }
  | { kind: 'discovery'; scents: string[] }
  | { kind: 'studio'; name: string; story: string; scents: string[]; layers?: WaxLayer[]; glaze: string; pattern: string; placement?: StickerPlacement; shape?: string; packaging: string; packagingVariant?: string; message?: string; voiceId?: string; qrId?: string; qrVoiceOnly?: boolean; shareStory?: boolean; qrSide?: StudioQrPlacement | 'front' };

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  detail: string;
  quantity: number;
  selection?: CartSelection;
  priceVersion?: string;
};

export function readyCandleItem(product: SignatureProduct, packagingId = 'standard', candleName?: string) {
  const packaging = getPackaging(signaturePackagingId(packagingId))!;
  const label = candleName?.trim() || undefined;
  return {
    id: 'signature-' + product.slug + '-' + packaging.id,
    name: product.name, image: product.image, price: product.price + packaging.price,
    detail: [product.weight + 'g', packaging.name, label && 'Tên nến: ' + label].filter(Boolean).join(' · '),
    selection: { kind: 'signature' as const, slug: product.slug, packaging: packaging.id, candleName: label },
  };
}

const key = 'huong-que-cart';

export function cartSnapshot() {
  try {
    return typeof window === 'undefined' ? '[]' : localStorage.getItem(key) || '[]';
  } catch {
    return '[]';
  }
}

export function parseCart(snapshot: string): CartItem[] {
  try {
    const items = JSON.parse(snapshot);
    return Array.isArray(items) ? items.filter((item): item is CartItem => !!item && typeof item.id === 'string' && Number.isInteger(item.quantity)).map(item => {
      const selection = item.selection;
      if (!selection || !['signature', 'discovery', 'studio'].includes(selection.kind)) return item;
      if (selection.kind === 'signature') {
        const product = getProduct(selection.slug);
        const packaging = getPackaging(signaturePackagingId(selection.packaging));
        if (product && packaging) return {
          ...item, price: product.price + packaging.price, priceVersion: pricing.version,
          detail: [product.weight + 'g', packaging.name, selection.candleName && 'Tên nến: ' + selection.candleName].filter(Boolean).join(' · '),
          selection: {kind:'signature',slug:product.slug,packaging:packaging.id,candleName:selection.candleName},
        };
      }
      const price = pricing[selection.kind] + (selection.kind === 'discovery' ? 0 : getPackaging(selection.packaging)?.price ?? 0);
      return { ...item, detail: typeof item.detail === 'string' ? item.detail.replace(/(\d)[ \u00a0\u202f]+g\b/g, '$1g') : item.detail, price, priceVersion: pricing.version };
    }) : [];
  } catch {
    return [];
  }
}

export function getCart(): CartItem[] {
  return parseCart(cartSnapshot());
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(key, JSON.stringify(items));
  window.dispatchEvent(new Event('cart-updated'));
}

export function addToCart(item: Omit<CartItem, 'quantity'>, quantity = 1, replaceId?: string) {
  const cart = getCart();
  if (replaceId) {
    const index = cart.findIndex(entry => entry.id === replaceId);
    if (index < 0) throw new Error('Sản phẩm cần sửa không còn trong giỏ.');
    cart[index] = { ...item, id: replaceId, quantity, priceVersion: pricing.version };
    saveCart(cart);
    return;
  }
  const found = item.selection?.kind === 'studio' ? undefined : cart.find(entry =>
    item.selection ? JSON.stringify(entry.selection) === JSON.stringify(item.selection) : entry.id === item.id);
  if (found) {
    found.quantity = Math.min(99, found.quantity + quantity);
  } else {
    const id = cart.some(entry => entry.id === item.id) ? crypto.randomUUID() : item.id;
    cart.push({ ...item, id, quantity: Math.min(99, Math.max(1, quantity)), priceVersion: pricing.version });
  }
  saveCart(cart);
}

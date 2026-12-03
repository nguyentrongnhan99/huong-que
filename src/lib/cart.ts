import { pricing } from './pricing';
import { getPackaging } from './packaging';
import type { WaxLayer } from './studio';

export type CartSelection =
  | { kind: 'signature'; slug: string; packaging: string; message?: string }
  | { kind: 'discovery'; scents: string[] }
  | { kind: 'studio'; name: string; story: string; scents: string[]; layers?: WaxLayer[]; glaze: string; pattern: string; packaging: string; message?: string; voiceId?: string; qrId?: string; shareStory?: boolean; qrSide?: 'front' | 'back' };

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
      const price = pricing[selection.kind] + (selection.kind === 'discovery' ? 0 : getPackaging(selection.packaging)?.price ?? 0);
      return { ...item, price, priceVersion: pricing.version };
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

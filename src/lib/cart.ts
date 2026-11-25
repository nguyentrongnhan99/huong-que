export type CartSelection =
  | { kind: 'signature'; slug: string; packaging: string }
  | { kind: 'discovery'; scents: string[] }
  | { kind: 'studio'; name: string; story: string; scents: string[]; glaze: string; pattern: string; packaging: string; message?: string; voiceId?: string; qrId?: string; shareStory?: boolean; qrSide?: 'front' | 'back' };

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  detail: string;
  quantity: number;
  selection?: CartSelection;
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
    return Array.isArray(items) ? items : [];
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

export function addToCart(item: Omit<CartItem, 'quantity'>, quantity = 1) {
  const cart = getCart();
  const found = cart.find(entry => entry.id === item.id);
  if (found) found.quantity = Math.min(99, found.quantity + quantity);
  else cart.push({ ...item, quantity: Math.min(99, Math.max(1, quantity)) });
  saveCart(cart);
}

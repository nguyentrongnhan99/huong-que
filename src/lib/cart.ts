export type CartItem = { id: string; name: string; price: number; image: string; detail: string; quantity: number };
const key = 'huong-que-cart';
export function getCart(): CartItem[] { if (typeof window === 'undefined') return []; try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } }
export function saveCart(items: CartItem[]) { localStorage.setItem(key, JSON.stringify(items)); window.dispatchEvent(new Event('cart-updated')); }
export function addToCart(item: Omit<CartItem, 'quantity'>) { const cart = getCart(); const found = cart.find((x) => x.id === item.id); if (found) found.quantity += 1; else cart.push({ ...item, quantity: 1 }); saveCart(cart); }

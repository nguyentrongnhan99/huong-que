'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { cartSnapshot, parseCart } from './cart';

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener('cart-updated', listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener('cart-updated', listener);
  };
}

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, cartSnapshot, () => null);
  return useMemo(() => snapshot === null ? null : parseCart(snapshot), [snapshot]);
}

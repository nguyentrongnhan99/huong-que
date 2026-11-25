import type { CartItem, CartSelection } from '@/lib/cart';
import { imageUrl } from '@/lib/data';
import { discoveryPrice } from '@/lib/discovery';
import { getProduct } from '@/lib/mien-huong';
import { getPackaging } from '@/lib/packaging';
import { getStudioPrice, getStudioScent, isStudioRecipe, studioGlazes, studioPatterns } from '@/lib/studio';

function invalid(): never {
  throw new Error('INVALID_CART');
}

export function canonicalItem(input: unknown): CartItem {
  if (!input || typeof input !== 'object') return invalid();
  const item = input as Partial<CartItem>;
  if (!Number.isInteger(item.quantity) || item.quantity! < 1 || item.quantity! > 99) return invalid();
  const quantity = item.quantity!;
  const choice = item.selection as CartSelection | undefined;
  if (!choice) throw new Error('OLD_CART');

  if (choice.kind === 'signature') {
    const product = getProduct(choice.slug);
    const packaging = getPackaging(choice.packaging);
    if (!product?.available || !packaging || !product.packaging.includes(packaging.id)) return invalid();
    return {
      id: 'signature-' + product.slug + '-' + packaging.id,
      name: product.name, price: product.price + packaging.price, quantity,
      image: product.image,
      detail: '180 g · ' + packaging.name,
      selection: { kind: 'signature', slug: product.slug, packaging: packaging.id },
    };
  }

  if (choice.kind === 'discovery') {
    if (!Array.isArray(choice.scents) || choice.scents.length !== 3 || new Set(choice.scents).size !== 3) return invalid();
    const scents = choice.scents.map(slug => {
      const product = getProduct(slug);
      return product?.available && product.mini ? product : invalid();
    });
    return {
      id: 'discovery-' + [...choice.scents].sort().join('-'),
      name: 'Chạm Hương', price: discoveryPrice, quantity, image: scents[0].image,
      detail: '3 nến × 20 g · ' + scents.map(scent => scent.name).join(' · '),
      selection: { kind: 'discovery', scents: choice.scents },
    };
  }

  if (choice.kind === 'studio') {
    const glaze = studioGlazes.find(option => option.id === choice.glaze);
    const pattern = studioPatterns.find(option => option.id === choice.pattern);
    const packaging = getPackaging(choice.packaging);
    if (!glaze || !pattern || !packaging || !Array.isArray(choice.scents) || !isStudioRecipe(choice.scents)) return invalid();
    if (typeof choice.name !== 'string' || !choice.name.trim() || choice.name.trim().length > 100 ||
      typeof choice.story !== 'string' || choice.story.length > 1500 ||
      (choice.message !== undefined && (typeof choice.message !== 'string' || choice.message.length > 500)) ||
      (choice.voiceId !== undefined && !/^[a-f0-9]{48}$/.test(choice.voiceId)) ||
      (choice.qrId !== undefined && !/^[a-f0-9]{48}$/.test(choice.qrId))) return invalid();
    if ((choice.message?.trim() || choice.voiceId || (choice.shareStory && choice.story.trim())) && !choice.qrId) return invalid();
    const name = choice.name.trim();
    const detail = [glaze.name, pattern.name, ...choice.scents.map(id => getStudioScent(id)?.name), packaging.name].join(' · ');
    return {
      id: typeof item.id === 'string' ? item.id.slice(0, 120) : 'studio',
      name, image: imageUrl('photo-1603006905003-be475563bc59', 500), quantity,
      price: getStudioPrice(pattern.id, packaging.id),
      detail,
      selection: {
        kind: 'studio', name, story: choice.story.trim(), scents: choice.scents,
        glaze: glaze.id, pattern: pattern.id, packaging: packaging.id,
        message: choice.message?.trim(), voiceId: choice.voiceId, qrId: choice.qrId,
        shareStory: choice.shareStory === true, qrSide: choice.qrSide === 'back' ? 'back' : 'front',
      },
    };
  }

  return invalid();
}

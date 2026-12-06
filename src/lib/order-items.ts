import type { CartItem, CartSelection } from '@/lib/cart';
import { imageUrl } from '@/lib/data';
import { discoveryPrice } from '@/lib/discovery';
import { getProduct } from '@/lib/mien-huong';
import { getPackaging, signaturePackagingId } from '@/lib/packaging';
import { getStudioPackageVariant, getStudioPattern, getStudioPrice, getStudioScent, getWaxColor, isStudioMotif, isStudioRecipe, normalizeStickerPlacement, studioGlazes, studioShapes } from '@/lib/studio';
import { pricing } from '@/lib/pricing';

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
    const packaging = getPackaging(signaturePackagingId(choice.packaging));
    if (!product?.available || !packaging || !getPackaging(choice.packaging)) return invalid();
    const candleName = typeof choice.candleName === 'string' ? choice.candleName.trim().slice(0,30) : '';
    return {
      id: typeof item.id === 'string' ? item.id.slice(0,120) : 'signature-' + product.slug + '-' + packaging.id,
      name: product.name, price: product.price + packaging.price, quantity,
      image: product.image,
      detail: ['180g', packaging.name, candleName && 'Tên nến: ' + candleName].filter(Boolean).join(' · '),
      priceVersion: pricing.version,
      selection: { kind: 'signature', slug: product.slug, packaging: packaging.id, candleName: candleName || undefined },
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
      detail: '3 nến × 20g · ' + scents.map(scent => scent.name).join(' · '),
      priceVersion:pricing.version, selection: { kind: 'discovery', scents: choice.scents },
    };
  }

  if (choice.kind === 'studio') {
    const glaze = studioGlazes.find(option => option.id === choice.glaze);
    const pattern = getStudioPattern(choice.pattern);
    const packaging = getPackaging(choice.packaging);
    const shape = studioShapes.find(option => option.id === (choice.shape ?? 'classic'));
    if (!shape || !glaze || !pattern || !packaging || !isStudioMotif(glaze.id,pattern.id)) return invalid();
    const variant = getStudioPackageVariant(packaging.id, choice.packagingVariant);
    if (choice.packagingVariant && !variant) return invalid();
    const layers=Array.isArray(choice.layers) ? choice.layers : Array.isArray(choice.scents) ? choice.scents.map(scentId=>({scentId,waxColorId:'white'})) : [];
    if (layers.some(layer=>!layer || !getWaxColor(layer.waxColorId)) || !isStudioRecipe(layers.map(layer=>layer.scentId))) return invalid();
    if (typeof choice.name !== 'string' || choice.name.trim().length > 30 ||
      typeof choice.story !== 'string' || choice.story.length > 1500 ||
      (choice.message !== undefined && (typeof choice.message !== 'string' || choice.message.length > 200)) ||
      (choice.voiceId !== undefined && !/^[a-f0-9]{48}$/.test(choice.voiceId)) ||
      (choice.qrId !== undefined && !/^[a-f0-9]{48}$/.test(choice.qrId))) return invalid();
    if ((choice.voiceId || (choice.shareStory && choice.story.trim())) && !choice.qrId) return invalid();
    const name = choice.name.trim() || 'Dệt Hương';
    const detail = [shape.name, glaze.name, pattern.name, ...layers.map(layer=>getStudioScent(layer.scentId)?.name+' / '+getWaxColor(layer.waxColorId)?.name), variant ? `${packaging.name} – ${variant.name}` : packaging.name].join(' · ');
    return {
      id: typeof item.id === 'string' ? item.id.slice(0, 120) : 'studio',
      name, image: imageUrl('photo-1603006905003-be475563bc59', 500), quantity,
      price: getStudioPrice(pattern.id, packaging.id),
      detail, priceVersion:pricing.version,
      selection: {
        kind: 'studio', name, story: choice.shareStory ? choice.story.trim() : '', scents: layers.map(layer=>layer.scentId), layers,
        glaze: glaze.id, pattern: pattern.id, placement: pattern.id === 'plain' ? undefined : normalizeStickerPlacement(choice.placement),
        shape: shape.id, packaging: packaging.id, packagingVariant: variant?.id,
        message: choice.message?.trim(), voiceId: choice.voiceId, qrId: choice.qrId,
        qrVoiceOnly: choice.qrVoiceOnly === true && !!choice.voiceId, shareStory: choice.shareStory === true,
        qrSide: choice.qrSide === 'label' ? 'label' : 'back',
      },
    };
  }

  return invalid();
}

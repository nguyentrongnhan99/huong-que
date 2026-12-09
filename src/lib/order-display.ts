import { allProducts } from './mien-huong';
import { englishProductNames } from './english-content';
import { translator } from './ui-text';
import type { Locale } from './locale';

const productNames = new Map(allProducts.map(product => [product.name, englishProductNames[product.slug]]));

export function orderDisplay(locale: Locale) {
  const t = translator(locale);
  const name = (value: string) => locale === 'en' ? productNames.get(value) ?? t(value) : value;
  const detail = (value: string) => locale === 'en' ? value.split(' · ').map(segment => {
    if (segment.startsWith('Tên nến: ')) return 'Candle name: ' + segment.slice('Tên nến: '.length);
    return segment.split(/( \/ | – )/).map(part => name(part)).join('');
  }).join(' · ') : value;
  return { name, detail };
}

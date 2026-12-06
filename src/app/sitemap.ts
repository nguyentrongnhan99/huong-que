import type { MetadataRoute } from 'next';
import { collections, allProducts } from '@/lib/mien-huong';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://huong-que-sigma.vercel.app';
  const paths = [
    '/', '/en', '/artisans', '/collections', '/collections?view=original', '/cham-huong', '/studio', '/scent-finder', '/stories',
    '/about', '/support', '/faq', '/policies', '/contact',
    ...collections.map(({ slug }) => '/collections/' + slug),
    ...allProducts.flatMap(({ slug }) => ['/product/' + slug, '/stories/' + slug]),
  ];
  return paths.map(path => ({ url: new URL(path, origin).href }));
}

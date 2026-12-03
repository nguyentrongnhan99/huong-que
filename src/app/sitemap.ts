import type { MetadataRoute } from 'next';
import { collections, products } from '@/lib/mien-huong';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://huong-que-sigma.vercel.app';
  const paths = [
    '/', '/collections', '/cham-huong', '/studio', '/scent-finder', '/stories',
    '/about', '/refill', '/support', '/faq', '/policies',
    ...collections.map(({ slug }) => '/collections/' + slug),
    ...products.flatMap(({ slug }) => ['/product/' + slug, '/stories/' + slug]),
  ];
  return paths.map(path => ({ url: new URL(path, origin).href }));
}

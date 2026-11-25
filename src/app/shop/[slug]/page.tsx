import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { ProductDetail } from '@/components/product-detail';
import { getProduct, legacyProductSlugs, products } from '@/lib/mien-huong';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...products.map(({ slug }) => slug), ...Object.keys(legacyProductSlugs)].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? 'Sản phẩm', description: product?.description };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const redirectSlug = Object.hasOwn(legacyProductSlugs, slug) ? legacyProductSlugs[slug] : undefined;
  if (redirectSlug) permanentRedirect(`/shop/${redirectSlug}`);
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

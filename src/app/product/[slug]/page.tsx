import type { Metadata } from 'next';
import { getLocale, localePermanentRedirect } from '@/lib/server-locale';
import { englishProducts } from '@/lib/english-content';
import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/product-detail';
import { getProduct, legacyProductSlugs, allProducts } from '@/lib/mien-huong';

type PageProps = { params: Promise<{ slug: string }>; searchParams:Promise<{edit?:string}> };

export function generateStaticParams() {
  return [...allProducts.map(({ slug }) => slug), ...Object.keys(legacyProductSlugs)].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  const en = (await getLocale()) === 'en';
  const content = (en && englishProducts[slug]) || product;
  return { title: content?.name ?? (en ? 'Product' : 'Sản phẩm'), description: content?.description };
}

export default async function ProductPage({ params,searchParams }: PageProps) {
  const { slug } = await params;
  const redirectSlug = Object.hasOwn(legacyProductSlugs, slug) ? legacyProductSlugs[slug] : undefined;
  if (redirectSlug) return localePermanentRedirect(`/product/${redirectSlug}`);
  const product = getProduct(slug);
  if (!product) notFound();
  const {edit}=await searchParams;
  return <ProductDetail product={product} editId={typeof edit==='string'?edit:undefined}/>;
}

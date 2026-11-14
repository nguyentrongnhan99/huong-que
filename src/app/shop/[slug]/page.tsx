import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetail } from '@/components/product-detail';
import { getProducts } from '@/lib/catalog';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=(await getProducts()).find(x=>x.slug===slug);return {title:p?.name||'Sản phẩm'};}
export default async function ProductPage({params}:Props){const {slug}=await params;const product=(await getProducts()).find(x=>x.slug===slug);if(!product)notFound();return <ProductDetail product={product}/>}

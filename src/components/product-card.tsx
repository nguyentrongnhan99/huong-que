import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice, imageUrl } from '@/lib/data';
import type { Product } from '@/lib/data';
export function ProductCard({ product }: { product: Product }) { return <article className="product-card"><Link href={`/shop/${product.slug}`} className="product-photo" style={{ backgroundImage: `url('${imageUrl(product.image, 800)}')` }}>{product.tag && <span className="product-tag">{product.tag}</span>}</Link><div className="product-info"><div className="product-meta">{product.scent} · {product.region}</div><h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3><div className="product-bottom"><span>{formatPrice(product.price)}</span><Link className="text-link" href={`/shop/${product.slug}`}>Khám phá <ArrowUpRight size={13}/></Link></div></div></article>; }

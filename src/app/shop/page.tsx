import type { Metadata } from 'next';
import Link from 'next/link';
import { ShopCatalog } from '@/components/shop-catalog';
import { getProducts } from '@/lib/catalog';
export const metadata:Metadata={title:'Nến làm sẵn'};
export default async function Shop(){const products=await getProducts();return <><section className="page-hero"><span className="eyebrow-light">BỘ SƯU TẬP HƯƠNG QUÊ</span><h1>Chọn một miền nhớ</h1><p>Nến gốm làm thủ công theo mẻ nhỏ, kể những câu chuyện Việt qua từng nốt hương. Chọn một bộ sample để làm quen trước khi chọn chiếc hũ lớn.</p></section><section className="container page-content"><div className="notice" style={{marginBottom:24}}>Chưa biết mình hợp mùi nào? <Link href="#chon-mui"><strong>Khám phá các mẫu thử</strong></Link> · Chọn “Chỉ xem mùi có sample” để tìm hương phù hợp.</div><div id="chon-mui"><ShopCatalog products={products}/></div></section></>}

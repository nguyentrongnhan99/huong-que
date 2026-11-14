import type { Metadata } from 'next';
import Link from 'next/link';
import { ShopCatalog } from '@/components/shop-catalog';
import { getProducts } from '@/lib/catalog';
export const metadata:Metadata={title:'Nến làm sẵn'};
export default async function Shop(){const products=await getProducts();return <><section className="page-hero"><span className="eyebrow-light">BỘ SƯU TẬP HƯƠNG QUÊ</span><h1>Chọn một miền nhớ</h1><p>Nến gốm làm thủ công theo mẻ nhỏ, kể những câu chuyện Việt qua từng nốt hương. Chọn một bộ sample để làm quen trước khi chọn chiếc hũ lớn.</p></section><section className="container page-content"><div className="notice" style={{marginBottom:24}}>Chưa biết mình hợp mùi nào? <Link href="/shop?sample=true"><strong>Thử bộ sample 6 mùi</strong></Link> · Các sản phẩm có sample được đánh dấu để bạn lọc bên dưới.</div><ShopCatalog products={products}/></section></>}

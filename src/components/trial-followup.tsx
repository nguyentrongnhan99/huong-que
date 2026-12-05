'use client';

import Link from 'next/link';
import { useState } from 'react';
import { demoEvent } from '@/lib/demo-events';
import { getProduct, allProducts } from '@/lib/mien-huong';
import { intensityLabels, scentProfile } from '@/lib/scent-profile';
import { toStudioScent } from '@/lib/studio';

export function TrialFollowup({ slugs }: { slugs: string[] }) {
  const [favorite,setFavorite]=useState('');
  const product=getProduct(favorite);
  const replacement=product && !product.available ? allProducts.find(item=>item.available&&scentProfile(item.slug).family===scentProfile(product.slug).family) : undefined;
  const sku=product?.available ? product : replacement;
  const studioScent=product?toStudioScent(product.slug):undefined;
  return <section className="commerce-panel v2-trial"><h2>Chọn mùi bạn thích nhất</h2>
    {slugs.length===3?<div className="v2-picker">{slugs.map(slug=><button type="button" className="option" key={slug} aria-pressed={favorite===slug} onClick={()=>setFavorite(slug)}>{getProduct(slug)?.name??slug}</button>)}</div>:<label>Mùi từ danh mục<select value={favorite} onChange={event=>setFavorite(event.target.value)}><option value="">Chọn một mùi</option>{allProducts.map(item=><option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>}
    {product&&<div className="v2-trial-selected"><h3>{product.name}</h3><p>{product.description}</p><p>{scentProfile(product.slug).family} · Độ đậm {intensityLabels[scentProfile(product.slug).intensity].toLowerCase()}</p>
      {!product.available&&<p>Mùi này chưa có bản 180 g. {replacement?'Bạn có thể khám phá '+replacement.name+'.':'Hãy xem thêm các mùi trong bộ sưu tập.'}</p>}
      <div className="commerce-actions">{sku&&<Link className="btn" href={'/product/'+sku.slug} onClick={()=>demoEvent('trial_upgrade_click')}>{product.available?'Mua bản 180 g':'Xem mùi gần nhất'}</Link>}
      <Link className="btn btn-outline" href={'/studio'+(studioScent?'?scent='+encodeURIComponent(studioScent):'')} onClick={()=>demoEvent('trial_upgrade_click')}>Dệt Hương từ mùi này</Link></div>
    </div>}
    <div className="commerce-actions"><Link className="text-link" href="/scent-finder">Tìm gợi ý khác</Link><Link className="text-link" href="/collections">Xem bộ sưu tập</Link><Link className="text-link" href="/studio">Quay lại bản nháp Studio</Link></div>
  </section>;
}

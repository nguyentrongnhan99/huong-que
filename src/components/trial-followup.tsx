'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useState } from 'react';
import { demoEvent } from '@/lib/demo-events';
import { englishProducts } from '@/lib/english-content';
import { getProduct, allProducts } from '@/lib/mien-huong';
import { intensityLabels, scentProfile } from '@/lib/scent-profile';
import { toStudioScent } from '@/lib/studio';

export function TrialFollowup({ slugs }: { slugs: string[] }) {
  const t = useText();
  const en = useLocale() === "en";
  const label = (slug: string) => (en && englishProducts[slug]?.name) || getProduct(slug)?.name || slug;
  const [favorite,setFavorite]=useState('');
  const product=getProduct(favorite);
  const replacement=product && !product.available ? allProducts.find(item=>item.available&&scentProfile(item.slug).family===scentProfile(product.slug).family) : undefined;
  const sku=product?.available ? product : replacement;
  const studioScent=product?toStudioScent(product.slug):undefined;
  return <section className="commerce-panel v2-trial"><h2>{t("Chọn mùi bạn thích nhất")}</h2>
    {slugs.length===3?<div className="v2-picker">{slugs.map(slug=><button type="button" className="option" key={slug} aria-pressed={favorite===slug} onClick={()=>setFavorite(slug)}>{label(slug)}</button>)}</div>:<label>{t("Mùi từ danh mục")}<select value={favorite} onChange={event=>setFavorite(event.target.value)}><option value="">{t("Chọn một mùi")}</option>{allProducts.map(item=><option key={item.slug} value={item.slug}>{label(item.slug)}</option>)}</select></label>}
    {product&&<div className="v2-trial-selected"><h3>{label(product.slug)}</h3><p>{(en && englishProducts[product.slug]?.description) || product.description}</p><p>{t(scentProfile(product.slug).family)}{" " + t("· Độ đậm") + " "}{t(intensityLabels[scentProfile(product.slug).intensity]).toLowerCase()}</p>
      {!product.available&&<p>{t("Mùi này chưa có bản 180g.") + " "}{replacement?t("Bạn có thể khám phá") + " " + label(replacement.slug) + ".":t("Hãy xem thêm các mùi trong bộ sưu tập.")}</p>}
      <div className="commerce-actions">{sku&&<Link className="btn" href={'/product/'+sku.slug} onClick={()=>demoEvent('trial_upgrade_click')}>{product.available?t("Mua bản 180g"):t("Xem mùi gần nhất")}</Link>}
      <Link className="btn btn-outline" href={'/studio'+(studioScent?'?scent='+encodeURIComponent(studioScent):'')} onClick={()=>demoEvent('trial_upgrade_click')}>{t("Dệt Hương từ mùi này")}</Link></div>
    </div>}
    <div className="commerce-actions"><Link className="text-link" href="/scent-finder">{t("Tìm gợi ý khác")}</Link><Link className="text-link" href="/collections">{t("Xem bộ sưu tập")}</Link><Link className="text-link" href="/studio">{t("Quay lại bản nháp Studio")}</Link></div>
  </section>;
}

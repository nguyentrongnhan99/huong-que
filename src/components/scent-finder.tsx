'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { englishProducts } from '@/lib/english-content';
import { products } from '@/lib/mien-huong';
import { intensityLabels, moods, normalizeScentText, occasions, scentFamilies, scentProfile } from '@/lib/scent-profile';
import { demoEvent } from '@/lib/demo-events';
import { ProductCard } from './product-card';

export function ScentFinder() {
  const t = useText();
  const en = useLocale() === "en";
  const [results,setResults] = useState<typeof products|null>(null);
  function find(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const avoid=normalizeScentText(String(data.get('avoid')??'')).split(',').map(x=>x.trim()).filter(Boolean);
    const result=products.filter(p=>p.available).filter(p=>!avoid.some(term=>normalizeScentText([p.scent,p.description,...p.notes,...(en ? (englishProducts[p.slug]?.notes ?? []) : [])].join(' ')).includes(term))).map(product=>{
      const profile=scentProfile(product.slug);
      return {product,score:Number(profile.family===data.get('family'))*5+Number(profile.mood===data.get('mood'))*3+
        Number(String(profile.intensity)===data.get('intensity'))*2+Number(data.get('occasion')===occasions[1]&&profile.gift)};
    }).sort((a,b)=>b.score-a.score).slice(0,3).map(entry=>entry.product);
    setResults(result);
    demoEvent('recommendation_view');
  }

  return <div className="v2-finder"><form className="commerce-panel form-stack" onSubmit={find}>
    <label>{t("Bạn chọn cho ai?")}<select name="occasion">{occasions.map(item=><option key={item} value={item}>{t(item)}</option>)}</select></label>
    <label>{t("Bạn thích nhóm hương nào?")}<select name="family"><option value="">{t("Chưa biết")}</option>{scentFamilies.map(item=><option key={item} value={item}>{t(item)}</option>)}</select></label>
    <label>{t("Bạn muốn không gian có cảm giác gì?")}<select name="mood"><option value="">{t("Bất kỳ")}</option>{moods.map(item=><option key={item} value={item}>{t(item)}</option>)}</select></label>
    <div className="v2-quiz-fields"><label>{t("Độ đậm")}<select name="intensity"><option value="">{t("Bất kỳ")}</option>{Object.entries(intensityLabels).map(([id,label])=><option value={id} key={id}>{t(label)}</option>)}</select></label><label>{t("Mùi muốn tránh")}<input name="avoid" maxLength={120} placeholder={t("Ví dụ: quế, cà phê")}/></label></div>
    <button className="btn">{t("Xem gợi ý")}</button><Link href="/collections" className="text-link">{t("Bỏ qua và xem bộ sưu tập")}</Link>
  </form>
  {results && <section aria-live="polite"><h2>{t("Mùi hương gợi ý")}</h2>{results.length?<div className="v2-finder-results">{results.map(product=>{const profile=scentProfile(product.slug);return <article key={product.slug}><ProductCard product={product}/><p>{t(profile.family)}{t(", độ đậm") + " "}{t(intensityLabels[profile.intensity]).toLowerCase()}{t(". Gợi cảm giác") + " "}{t(profile.mood).toLowerCase()}.</p>
    <div className="commerce-actions"><Link className="text-link" href={'/cham-huong?scent='+encodeURIComponent(product.slug)}>{t("Thử mùi")}</Link><Link className="text-link" href={'/studio?scent='+encodeURIComponent(product.slug)}>{t("Dệt từ mùi này")}</Link></div></article>;})}</div>:<p>{t("Chưa tìm thấy mùi phù hợp. Hãy đổi mùi muốn tránh hoặc mở bộ sưu tập.")}</p>}</section>}
  </div>;
}

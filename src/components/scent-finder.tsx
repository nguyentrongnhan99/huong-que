'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { products } from '@/lib/mien-huong';
import { intensityLabels, moods, normalizeScentText, occasions, scentFamilies, scentProfile } from '@/lib/scent-profile';
import { demoEvent } from '@/lib/demo-events';
import { ProductCard } from './product-card';

export function ScentFinder() {
  const [results,setResults] = useState<typeof products|null>(null);
  function find(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const avoid=normalizeScentText(String(data.get('avoid')??'')).split(',').map(x=>x.trim()).filter(Boolean);
    const result=products.filter(p=>p.available).filter(p=>!avoid.some(term=>normalizeScentText([p.scent,p.description,...p.notes].join(' ')).includes(term))).map(product=>{
      const profile=scentProfile(product.slug);
      return {product,score:Number(profile.family===data.get('family'))*5+Number(profile.mood===data.get('mood'))*3+
        Number(String(profile.intensity)===data.get('intensity'))*2+Number(data.get('occasion')===occasions[1]&&profile.gift)};
    }).sort((a,b)=>b.score-a.score).slice(0,3).map(entry=>entry.product);
    setResults(result);
    demoEvent('recommendation_view');
  }

  return <div className="v2-finder"><form className="commerce-panel form-stack" onSubmit={find}>
    <label>Bạn chọn cho ai?<select name="occasion">{occasions.map(item=><option key={item}>{item}</option>)}</select></label>
    <label>Bạn thích nhóm hương nào?<select name="family"><option value="">Chưa biết</option>{scentFamilies.map(item=><option key={item}>{item}</option>)}</select></label>
    <label>Bạn muốn không gian có cảm giác gì?<select name="mood"><option value="">Bất kỳ</option>{moods.map(item=><option key={item}>{item}</option>)}</select></label>
    <div className="v2-quiz-fields"><label>Độ đậm<select name="intensity"><option value="">Bất kỳ</option>{Object.entries(intensityLabels).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label><label>Mùi muốn tránh<input name="avoid" maxLength={120} placeholder="Ví dụ: quế, cà phê"/></label></div>
    <button className="btn">Xem gợi ý</button><Link href="/collections" className="text-link">Bỏ qua và xem bộ sưu tập</Link>
  </form>
  {results && <section aria-live="polite"><h2>Mùi hương gợi ý</h2>{results.length?<div className="v2-finder-results">{results.map(product=>{const profile=scentProfile(product.slug);return <article key={product.slug}><ProductCard product={product}/><p>{profile.family}, độ đậm {intensityLabels[profile.intensity].toLowerCase()}. Gợi cảm giác {profile.mood.toLowerCase()}.</p>
    <div className="commerce-actions"><Link className="text-link" href={'/cham-huong?scent='+encodeURIComponent(product.slug)}>Thử mùi</Link><Link className="text-link" href={'/studio?scent='+encodeURIComponent(product.slug)}>Dệt từ mùi này</Link></div></article>;})}</div>:<p>Chưa tìm thấy mùi phù hợp. Hãy đổi mùi muốn tránh hoặc mở bộ sưu tập.</p>}</section>}
  </div>;
}

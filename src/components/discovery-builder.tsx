'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Check, Plus, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { addToCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { discoveryPrice } from '@/lib/discovery';
import { demoEvent } from '@/lib/demo-events';
import { intensityLabels, scentProfile } from '@/lib/scent-profile';
import type { SignatureProduct } from '@/lib/mien-huong';

type Props = { scents: SignatureProduct[]; initial: string[]; missing: boolean; editId?: string };

export function DiscoveryBuilder({ scents, initial, missing, editId }: Props) {
  const cart = useCart();
  if (editId && !cart) return <p>Đang mở bộ thử trong giỏ…</p>;
  const edit = cart?.find(item=>item.id===editId && item.selection?.kind==='discovery');
  if (editId && (!edit || edit.selection?.kind!=='discovery')) return <p>Bộ thử này không còn trong giỏ. <Link href="/cart" className="text-link">Về giỏ hàng</Link></p>;
  return <Builder scents={scents} initial={edit?.selection?.kind==='discovery' ? edit.selection.scents.filter(id=>scents.some(scent=>scent.slug===id)) : initial} missing={missing} editId={editId} quantity={edit?.quantity??1}/>;
}

function Builder({scents,initial,missing,editId,quantity}:Props&{quantity:number}) {
  const [selected,setSelected] = useState(initial);
  const [error,setError] = useState('');
  const router = useRouter();
  function toggle(slug:string) {
    setSelected(current=>current.includes(slug)?current.filter(item=>item!==slug):current.length<3?[...current,slug]:current);
    demoEvent('select_sample');
  }
  function add() {
    const chosen = selected.map(slug=>scents.find(scent=>scent.slug===slug));
    if(chosen.length!==3 || chosen.some(scent=>!scent))return;
    try {
      addToCart({ id:'discovery-'+[...selected].sort().join('-'), name:'Chạm Hương', image:chosen[0]!.image,
        detail:'3 nến × 20 g · '+chosen.map(scent=>scent!.name).join(' · '), price:discoveryPrice,
        selection:{kind:'discovery',scents:selected},
      },quantity,editId);
      demoEvent('trial_add_to_cart');demoEvent('cart_add');
      router.push('/cart');
    } catch (cause) { setError(cause instanceof Error?cause.message:'Chưa cập nhật được giỏ hàng.'); }
  }
  return <div className="discovery-layout"><div>
    <h2>Chọn ba mùi bạn muốn thử</h2>
    <p>Thử từng mẫu riêng để phân biệt mùi. Đặt nến trên mặt chịu nhiệt, tránh gió lùa và luôn quan sát khi thắp.</p>
    {missing && <p className="notice">Một số mùi chưa có mẫu nhỏ. Bạn có thể chọn mùi khác bên dưới.</p>}
    <div className="discovery-options">{scents.map(scent=>{
      const picked=selected.includes(scent.slug), profile=scentProfile(scent.slug);
      return <button type="button" className="discovery-option v2-sample" key={scent.slug} aria-pressed={picked} disabled={!picked&&selected.length===3} onClick={()=>toggle(scent.slug)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={scent.image} loading="lazy" alt="" width={72} height={72}/>
        <span><strong>{scent.name}</strong><small>{profile.family} · {intensityLabels[profile.intensity]}</small><small>{scent.notes.join(' → ')}</small></span>
        {picked?<Check size={18} aria-hidden/>:<Plus size={18} aria-hidden/>}
      </button>;
    })}</div></div>
    <aside className="commerce-panel discovery-summary"><h2>Bộ thử của bạn</h2><p aria-live="polite">{selected.length}/3 mùi · 3 × 20 g</p>
      <ol>{[0,1,2].map(i=>{const scent=scents.find(item=>item.slug===selected[i]);return <li key={i}>{scent?.name??'Chưa chọn mùi'}{scent&&<button type="button" onClick={()=>toggle(scent.slug)} aria-label={'Bỏ '+scent.name}><X size={16}/></button>}</li>;})}</ol>
      <strong className="commerce-price">{formatPrice(discoveryPrice*quantity)}</strong>
      <button className="btn" type="button" disabled={selected.length!==3} onClick={add}><ShoppingBag size={16}/>{editId?'Cập nhật bộ thử':'Thêm bộ thử vào giỏ'}</button>{error&&<p role="alert">{error}</p>}
      <Link className="text-link" href="/scent-finder">Cần gợi ý mùi?</Link>
    </aside></div>;
}

'use client';
import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useLocaleRouter as useRouter } from '@/components/locale-provider';
import { useState } from 'react';
import { Check, Plus, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { addToCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { englishEditorial, englishProducts } from '@/lib/english-content';
import { discoveryPrice } from '@/lib/discovery';
import { demoEvent } from '@/lib/demo-events';
import { collections, type SignatureProduct } from '@/lib/mien-huong';
import { scentEditorial } from '@/lib/scent-editorial';
import { toStudioScent } from '@/lib/studio';
import { StoreImage } from './store-image';

type Props = { scents: SignatureProduct[]; availableSlugs: string[]; initial: string[]; missing: boolean; editId?: string };

export function DiscoveryBuilder({ scents, availableSlugs, initial, missing, editId }: Props) {
  const t = useText();
  const cart = useCart();
  if (editId && !cart) return <p>{t("Đang mở bộ thử trong giỏ…")}</p>;
  const edit = cart?.find(item=>item.id===editId && item.selection?.kind==='discovery');
  if (editId && (!edit || edit.selection?.kind!=='discovery')) return <p>{t("Bộ thử này không còn trong giỏ.") + " "}<Link href="/cart" className="text-link">{t("Về giỏ hàng")}</Link></p>;
  return <Builder scents={scents} availableSlugs={availableSlugs} initial={edit?.selection?.kind==='discovery' ? edit.selection.scents.filter(id=>scents.some(scent=>scent.slug===id)) : initial} missing={missing} editId={editId} quantity={edit?.quantity??1}/>;
}

function Builder({scents,availableSlugs,initial,missing,editId,quantity}:Props&{quantity:number}) {
  const t = useText();
  const en = useLocale() === "en" ? englishEditorial.discovery : null;
  const [selected,setSelected] = useState(initial);
  const [error,setError] = useState('');
  const [source,setSource] = useState(initial.length ? scents.find(scent=>scent.slug===initial[0])?.original ? 'original' : 'collection' : '');
  const [collection,setCollection] = useState('');
  const available = scents.filter(scent => availableSlugs.includes(scent.slug) &&
    (source === 'original' ? scent.original : !scent.original && (!collection || scent.collection===collection)));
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
        detail:'3 nến × 20g · '+chosen.map(scent=>scent!.name).join(' · '), price:discoveryPrice,
        selection:{kind:'discovery',scents:selected},
      },quantity,editId);
      demoEvent('trial_add_to_cart');demoEvent('cart_add');
      router.push('/cart');
    } catch (cause) { setError(cause instanceof Error?cause.message:'Chưa cập nhật được giỏ hàng.'); }
  }
  return <div className="discovery-layout" id="chon-mui"><div>
    <h2>{t("Chọn ba mùi bạn muốn thử")}</h2>
    {en && <p>{en.intro}</p>}
    <ul className="discovery-kit-contents">
      <li>{t("3 mẫu nến nhỏ, mỗi mẫu 20g, mỗi mẫu một mùi.")}</li>
      <li>{t("Đựng trong hũ nhôm.")}</li>
      <li>{t("3 đế gỗ nhỏ để kê nến khi đốt.")}</li>
      <li>{t("1 thẻ giới thiệu tên mùi, câu chuyện và cảm giác khi đốt của 3 mẫu.")}</li>
      <li>{t("1 voucher giảm 20.000 ₫ khi mua cây nến 180g đầu tiên.")}</li>
    </ul>
    <p>{t("Thử từng mẫu riêng để phân biệt mùi. Đặt nến trên mặt chịu nhiệt, tránh gió lùa và luôn quan sát khi thắp.")}</p>
    {missing && <p className="notice">{t("Một số mùi chưa có mẫu nhỏ. Bạn có thể chọn mùi khác bên dưới.")}</p>}
    <div className="feedback-picker" role="group" aria-label={t("Nguồn hương")}>
      <button className="option" aria-pressed={source==='original'} onClick={()=>setSource('original')}>{t("Hương nguyên bản")}</button>
      <button className="option" aria-pressed={source==='collection'} onClick={()=>setSource('collection')}>{t("Hương từ bộ sưu tập")}</button>
    </div>
    {source==='collection' && <div className="feedback-picker" role="group" aria-label={t("Bộ sưu tập")}>
      <button className="option" aria-pressed={!collection} onClick={()=>setCollection('')}>{t("Tất cả")}</button>
      {collections.map(item=><button key={item.slug} className="option" aria-pressed={collection===item.slug} onClick={()=>setCollection(item.slug)}>{item.name}</button>)}
    </div>}
    {en && source && <p>{en.scentsIntro}</p>}
    {source && <div className="discovery-options">{available.map(scent=>{
      const content = en ? englishProducts[scent.slug] : undefined;
      const picked=selected.includes(scent.slug);
      const editorial=scentEditorial[toStudioScent(scent.slug) ?? ''];
      return <button type="button" className="discovery-option v2-sample" key={scent.slug} aria-pressed={picked} disabled={!picked&&selected.length===3} onClick={()=>toggle(scent.slug)}>
        <StoreImage src={scent.images[1]?.src ?? scent.image} width={72} height={72} unoptimized alt=""/>
        <span><strong>{content?.name ?? scent.name}</strong><small><b>{t("Câu chuyện:")}</b> {content?.story ?? scent.story}</small><small><b>{t("Cảm giác khi đốt:")}</b> {content?.description ?? (scent.original ? editorial?.description : scent.meaning)}</small></span>
        {en && !picked && <span>{en.select}</span>}
        {picked?<Check size={18} aria-hidden/>:<Plus size={18} aria-hidden/>}
      </button>;
    })}</div>}</div>
    <aside className="commerce-panel discovery-summary"><h2>{t("Bộ thử của bạn")}</h2><p aria-live="polite">{selected.length}{t("/3 mùi · 3 × 20g")}</p>{en && <p>{en.choose}</p>}
      <ol>{[0,1,2].map(i=>{const scent=scents.find(item=>item.slug===selected[i]);return <li key={i}>{(en && scent && englishProducts[scent.slug]?.name) || scent?.name || t("Chưa chọn mùi")}{scent&&<button type="button" onClick={()=>toggle(scent.slug)} aria-label={t("Bỏ")+" "+((en && englishProducts[scent.slug]?.name) || scent.name)}><X size={16}/></button>}</li>;})}</ol>
      <strong className="commerce-price">{en && quantity === 1 ? en.price : formatPrice(discoveryPrice*quantity)}</strong>
      <button className="btn" type="button" disabled={selected.length!==3} onClick={add}><ShoppingBag size={16}/>{editId?t("Cập nhật bộ thử"):t("Thêm bộ thử vào giỏ")}</button>{error&&<p role="alert">{t(error)}</p>}
      {en && <div><h3>{en.unsure}</h3><p>{en.suggestion}</p></div>}
      <Link className="text-link" href="/scent-finder">{t("Cần gợi ý mùi?")}</Link>
    </aside></div>;
}

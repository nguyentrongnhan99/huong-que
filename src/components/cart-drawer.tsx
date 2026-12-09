'use client';

import { useLocale, useText } from '@/components/locale-provider';
import {useEffect,useRef} from 'react';
import { LocaleLink as Link } from '@/components/locale-provider';
import { X } from 'lucide-react';
import { orderDisplay } from '@/lib/order-display';
import { formatPrice } from '@/lib/data';
import { useCart } from '@/lib/use-cart';

export function CartDrawer(){
  const t = useText();
  const display = orderDisplay(useLocale());
  const dialog=useRef<HTMLDialogElement>(null);
  const items=useCart() ?? [];
  useEffect(()=>{
    const open=()=>{if(dialog.current&&!dialog.current.open)dialog.current.showModal()};
    window.addEventListener('mien-huong-open-cart',open);
    return ()=>window.removeEventListener('mien-huong-open-cart',open);
  },[]);
  const close=()=>dialog.current?.close();
  return <dialog ref={dialog} className="v2-cart-drawer" aria-labelledby="drawer-title" onClick={event=>{if(event.target===event.currentTarget)close()}}>
    <div className="v2-drawer-content"><header><h2 id="drawer-title">{t("Giỏ hàng")}</h2><button type="button" className="option" aria-label={t("Đóng giỏ hàng")} onClick={close}><X size={20}/></button></header>
    {items.length ? <><p role="status">{t("Sản phẩm đã có trong giỏ.")}</p><ul>{items.map(item=><li key={item.id}><span>{display.name(item.name)} × {item.quantity}</span><strong>{formatPrice(item.price*item.quantity)}</strong></li>)}</ul>
      <p><strong>{t("Tạm tính") + " "}{formatPrice(items.reduce((total,item)=>total+item.price*item.quantity,0))}</strong></p>
      <Link className="btn" href="/cart" onClick={close}>{t("Xem và sửa giỏ hàng")}</Link></> : <p>{t("Giỏ hàng đang trống.")}</p>}
    <button className="option" type="button" onClick={close}>{t("Tiếp tục khám phá")}</button></div>
  </dialog>;
}

'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useState } from 'react';
import { getCart, saveCart, type CartItem } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { orderDisplay } from '@/lib/order-display';
import { formatPrice } from '@/lib/data';

export function CartPage() {
  const t = useText();
  const display = orderDisplay(useLocale());
  const snapshot = useCart();
  const items = snapshot ?? [];
  const [removed,setRemoved]=useState<CartItem>();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasOld = items.some(item => !item.selection);

  return (
    <>
      <section className="page-hero"><h1>{t("Giỏ hàng")}</h1><p>{t("Xem lại mùi hương, bao bì và những lựa chọn dành riêng cho món quà.")}</p></section>
      <section className="container section">
        {removed&&<div className="notice" role="status">{t("Đã xóa") + " "}{display.name(removed.name)}. <button className="text-link" onClick={()=>{const now=getCart();if(!now.some(item=>item.id===removed.id))saveCart([...now,removed]);setRemoved(undefined)}}>{t("Hoàn tác")}</button></div>}
        {!snapshot ? <p role="status">{t("Đang mở giỏ hàng…")}</p> : !items.length ? (
          <div className="commerce-panel"><h2>{t("Giỏ hàng đang trống")}</h2><Link className="btn" href="/shop">{t("Khám phá cửa hàng")}</Link></div>
        ) : (
          <div className="cart-layout">
            <div>
              {hasOld && <div className="notice">{t("Giỏ hàng có sản phẩm từ danh mục cũ.") + " "}<button type="button" className="text-link" onClick={() => saveCart(items.filter(item => item.selection))}>{t("Bỏ các mục cũ")}</button>{" " + t("để tiếp tục.")}</div>}
              {items.map(item => (
                <article className="commerce-cart-row" key={item.id}>
                  <div className="cart-thumb" style={{ backgroundImage: `url('${item.image}')` }} aria-hidden />
                  <div>
                    <h2>{display.name(item.name)}</h2>
                    <p>{display.detail(item.detail)}</p><p>{t("Đơn giá") + " "}{formatPrice(item.price)}</p>
                    {item.selection && <div className="cart-line-links">
                      <Link className="text-link" href={editHref(item)}>{t("Chỉnh sửa")}</Link>
                      {item.selection.kind === 'studio' && item.selection.qrId && <Link className="text-link" href={'/memory/' + item.selection.qrId}>{t("Xem thông điệp QR")}</Link>}
                    </div>}
                    <div className="quantity-control">
                      <button type="button" aria-label={t("Giảm số lượng") + " " + display.name(item.name)} disabled={item.quantity <= 1} onClick={() => saveCart(items.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity - 1 } : entry))}>−</button>
                      <output>{item.quantity}</output>
                      <button type="button" aria-label={t("Tăng số lượng") + " " + display.name(item.name)} disabled={item.quantity >= 99} onClick={() => saveCart(items.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))}>+</button>
                    </div>
                  </div>
                  <div className="commerce-cart-actions"><strong>{formatPrice(item.price * item.quantity)}</strong><button type="button" className="text-link" onClick={() => {setRemoved(item);saveCart(items.filter(entry=>entry.id!==item.id))}}>{t("Xóa")}</button></div>
                </article>
              ))}
            </div>
            <aside className="commerce-panel">
              <h2>{t("Tóm tắt đơn hàng")}</h2>
              <p>{t("Tạm tính cho") + " "}{items.reduce((sum, item) => sum + item.quantity, 0)}{" " + t("sản phẩm")}</p>
              <strong className="commerce-price">{formatPrice(total)}</strong>
              {!hasOld && <Link className="btn" href="/checkout">{t("Tiếp tục đặt hàng")}</Link>}
              <Link className="text-link" href="/shop">{t("Tiếp tục khám phá")}</Link>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}

function editHref(item:CartItem){
  const choice=item.selection;
  const path=choice?.kind==='studio'?'/studio':choice?.kind==='discovery'?'/cham-huong':choice?.kind==='signature'?'/product/'+encodeURIComponent(choice.slug):'/collections';
  return path+'?edit='+encodeURIComponent(item.id);
}

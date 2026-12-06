'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getCart, saveCart, type CartItem } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { formatPrice } from '@/lib/data';

export function CartPage() {
  const snapshot = useCart();
  const items = snapshot ?? [];
  const [removed,setRemoved]=useState<CartItem>();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasOld = items.some(item => !item.selection);

  return (
    <>
      <section className="page-hero"><h1>Giỏ hàng</h1><p>Xem lại mùi hương, bao bì và những lựa chọn dành riêng cho món quà.</p></section>
      <section className="container section">
        {removed&&<div className="notice" role="status">Đã xóa {removed.name}. <button className="text-link" onClick={()=>{const now=getCart();if(!now.some(item=>item.id===removed.id))saveCart([...now,removed]);setRemoved(undefined)}}>Hoàn tác</button></div>}
        {!snapshot ? <p role="status">Đang mở giỏ hàng…</p> : !items.length ? (
          <div className="commerce-panel"><h2>Giỏ hàng đang trống</h2><Link className="btn" href="/shop">Khám phá cửa hàng</Link></div>
        ) : (
          <div className="cart-layout">
            <div>
              {hasOld && <div className="notice">Giỏ hàng có sản phẩm từ danh mục cũ. <button type="button" className="text-link" onClick={() => saveCart(items.filter(item => item.selection))}>Bỏ các mục cũ</button> để tiếp tục.</div>}
              {items.map(item => (
                <article className="commerce-cart-row" key={item.id}>
                  <div className="cart-thumb" style={{ backgroundImage: `url('${item.image}')` }} aria-hidden />
                  <div>
                    <h2>{item.name}</h2>
                    <p>{item.detail}</p><p>Đơn giá {formatPrice(item.price)}</p>
                    {item.selection && <div className="cart-line-links">
                      <Link className="text-link" href={editHref(item)}>Chỉnh sửa</Link>
                      {item.selection.kind === 'studio' && item.selection.qrId && <Link className="text-link" href={'/memory/' + item.selection.qrId}>Xem thông điệp QR</Link>}
                    </div>}
                    <div className="quantity-control">
                      <button type="button" aria-label={'Giảm số lượng ' + item.name} disabled={item.quantity <= 1} onClick={() => saveCart(items.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity - 1 } : entry))}>−</button>
                      <output>{item.quantity}</output>
                      <button type="button" aria-label={'Tăng số lượng ' + item.name} disabled={item.quantity >= 99} onClick={() => saveCart(items.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry))}>+</button>
                    </div>
                  </div>
                  <div className="commerce-cart-actions"><strong>{formatPrice(item.price * item.quantity)}</strong><button type="button" className="text-link" onClick={() => {setRemoved(item);saveCart(items.filter(entry=>entry.id!==item.id))}}>Xóa</button></div>
                </article>
              ))}
            </div>
            <aside className="commerce-panel">
              <h2>Tóm tắt đơn hàng</h2>
              <p>Tạm tính cho {items.reduce((sum, item) => sum + item.quantity, 0)} sản phẩm</p>
              <strong className="commerce-price">{formatPrice(total)}</strong>
              {!hasOld && <Link className="btn" href="/checkout">Tiếp tục đặt hàng</Link>}
              <Link className="text-link" href="/shop">Tiếp tục khám phá</Link>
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

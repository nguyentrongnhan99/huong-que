'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { saveCart } from '@/lib/cart';
import { useCart } from '@/lib/use-cart';
import { formatPrice } from '@/lib/data';
import { getShipping, shippingOptions } from '@/lib/pricing';
import { demoEvent } from '@/lib/demo-events';

export const receiptKey = 'mien-huong-latest-order';
const checkoutKey = 'mien-huong-session-checkout-v2';
const fields = {name:'',email:'',phone:'',address:'',deliveryDate:'',note:'',shipping:'standard'};

function restoreFields(date:string) {
  try {
    const previous = JSON.parse(sessionStorage.getItem(checkoutKey)||'{}');
    return {...fields, deliveryDate:date,...previous};
  } catch { return {...fields,deliveryDate:date}; }
}

export function CheckoutForm({ date }: { date: string }) {
  const items=useCart();
  if(!items)return <p role="status">Đang mở đơn hàng…</p>;
  if(!items.length)return <div className="commerce-panel"><h2>Giỏ hàng đang trống</h2><Link className="btn" href="/collections">Chọn nến</Link></div>;
  if(items.some(item=>!item.selection))return <p>Hãy cập nhật sản phẩm cũ ở <Link className="text-link" href="/cart">giỏ hàng</Link> trước khi đặt.</p>;
  return <CheckoutFields date={date} items={items}/>;
}

function CheckoutFields({date,items}:{date:string;items:NonNullable<ReturnType<typeof useCart>>}) {
  const [values,setValues]=useState(()=>restoreFields(date));
  const [submitting,setSubmitting]=useState(false);
  const [error,setError]=useState<{text:string;field?:string}>();
  const requestId=useRef('');
  const router=useRouter();
  const shipping=getShipping(values.shipping)??shippingOptions[0];
  const subtotal=items.reduce((sum,item)=>sum+item.price*item.quantity,0);

  function update(key:keyof typeof fields,value:string){
    const next={...values,[key]:value};
    setValues(next);
    setError(undefined);
    try{sessionStorage.setItem(checkoutKey,JSON.stringify(next));}catch{}
  }

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(submitting)return;
    const form=event.currentTarget;
    setSubmitting(true);setError(undefined);
    requestId.current ||= crypto.randomUUID();
    try{
      const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,items,requestId:requestId.current})});
      const result=await response.json();
      if(!response.ok){
        setError({text:result.error||'Chưa lưu được đơn.',field:result.field});
        if(result.field)(form.elements.namedItem(result.field) as HTMLElement|null)?.focus();
        return;
      }
      sessionStorage.setItem(receiptKey,JSON.stringify(result));sessionStorage.removeItem(checkoutKey);
      demoEvent('checkout_demo_complete');
      saveCart([]);
      router.push('/order-confirmation');
    }catch{setError({text:'Chưa thể xác nhận đơn. Mời bạn thử lại.'});}
    finally{setSubmitting(false);}
  }
  const fieldError=(name:string)=>error?.field===name?<small className="v2-field-error" role="alert">{error.text}</small>:null;

  return <div className="checkout-grid">
    <form className="form-stack commerce-panel" onSubmit={submit}><h2>Thông tin nhận hàng</h2>
      <label>Họ và tên<input name="name" required minLength={2} maxLength={120} autoComplete="name" value={values.name} onChange={event=>update('name',event.target.value)}/>{fieldError('name')}</label>
      <label>Email<input name="email" required type="email" maxLength={254} autoComplete="email" value={values.email} onChange={event=>update('email',event.target.value)}/>{fieldError('email')}</label>
      <label>Số điện thoại<input name="phone" type="tel" required minLength={8} maxLength={40} autoComplete="tel" value={values.phone} onChange={event=>update('phone',event.target.value)}/>{fieldError('phone')}</label>
      <label>Địa chỉ nhận hàng<textarea name="address" required minLength={8} maxLength={500} autoComplete="street-address" value={values.address} onChange={event=>update('address',event.target.value)}/>{fieldError('address')}</label>
      <label>Phương thức giao<select name="shipping" value={values.shipping} onChange={event=>update('shipping',event.target.value)}>{shippingOptions.map(item=><option value={item.id} key={item.id}>{item.name} · {formatPrice(item.fee)}</option>)}</select>{fieldError('shipping')}</label>
      <label>Ngày muốn nhận<input name="deliveryDate" required type="date" min={date} value={values.deliveryDate} onChange={event=>update('deliveryDate',event.target.value)}/>{fieldError('deliveryDate')}</label>
      <label>Ghi chú cho đơn<textarea name="note" maxLength={300} value={values.note} onChange={event=>update('note',event.target.value)}/></label>
      <p className="notice">Đây là đơn mô phỏng. Không có giao dịch tiền hoặc giao hàng thực.</p>
      {error&&!error.field&&<p className="notice" role="alert">{error.text}</p>}
      <button className="btn" disabled={submitting}>{submitting?'Đang xác nhận…':'Xác nhận đơn mô phỏng'}</button>
    </form>
    <aside className="commerce-panel"><h2>Đơn của bạn</h2>{items.map(item=><div className="summary-line" key={item.id}><span>{item.name} × {item.quantity}</span><span>{formatPrice(item.price*item.quantity)}</span></div>)}
    <div className="summary-line"><span>Phí giao mô phỏng</span><span>{formatPrice(shipping.fee)}</span></div><div className="summary-line summary-total"><span>Tổng mô phỏng</span><strong>{formatPrice(subtotal+shipping.fee)}</strong></div><Link className="text-link" href="/cart">Sửa giỏ hàng</Link></aside>
  </div>;
}

'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { receiptKey } from '@/components/checkout-form';

const subscribe = () => () => {};
type Receipt = {orderCode:string;totalAmount:number;deliveryDate:string;shipping?:{name:string;fee:number};lines?:{name:string;quantity:number;price:number;detail:string;kitId?:string|null}[]};

function getSnapshot(){try{return sessionStorage.getItem(receiptKey)}catch{return null}}
export function OrderReceipt() {
  const raw=useSyncExternalStore(subscribe,getSnapshot,()=>null);
  const receipt=raw?JSON.parse(raw) as Receipt:null;
  const origin=useSyncExternalStore(subscribe,()=>location.origin,()=>'');

  return <article className="commerce-panel order-receipt"><CheckCircle2 size={34} aria-hidden/>
    {receipt?<><h1>Miên Hương đã nhận đơn</h1><p>Đơn mô phỏng đã được ghi nhận.</p><dl className="receipt-details">
      <dt>Mã đơn</dt><dd>{receipt.orderCode}</dd>
      <dt>Ngày muốn nhận</dt><dd>{receipt.deliveryDate.split('-').reverse().join('/')}</dd>
      {receipt.shipping&&<><dt>Phương thức giao</dt><dd>{receipt.shipping.name} · {formatPrice(receipt.shipping.fee)}</dd></>}
      <dt>Tổng mô phỏng</dt><dd>{formatPrice(receipt.totalAmount)}</dd>
    </dl>
    {receipt.lines?.map((line,index)=><div className="v2-receipt-line" key={index}><strong>{line.name} × {line.quantity} · {formatPrice(line.price*line.quantity)}</strong><p>{line.detail}</p>
      {line.kitId&&<><Link className="text-link" href={'/discover/'+line.kitId}>Mở trải nghiệm sau thử</Link>{origin&&<div className="v2-qr"><QRCodeSVG value={origin+'/discover/'+line.kitId} width={136} height={136} marginSize={4} title="Mã QR trải nghiệm sau thử"/></div>}</>}
    </div>)}
    <Link className="btn" href={'/orders/track?code='+receipt.orderCode}>Tra cứu đơn</Link></>:<><h1>Xác nhận đơn hàng</h1><p>Tra cứu bằng mã đơn và email đặt hàng của bạn.</p><Link className="btn" href="/orders/track">Tra cứu đơn</Link></>}
    <Link className="text-link" href="/">Về trang chủ</Link>
  </article>;
}

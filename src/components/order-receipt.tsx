'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { discoveryVoucher, type DemoReceipt } from '@/lib/demo-checkout';
import { receiptKey } from '@/components/checkout-form';

const subscribe = () => () => {};
function getSnapshot(){try{return sessionStorage.getItem(receiptKey)}catch{return null}}
export function OrderReceipt({ code }: { code?: string }) {
  const raw=useSyncExternalStore(subscribe,getSnapshot,()=>null);
  let receipt: DemoReceipt | null = null;
  try {
    const stored: DemoReceipt | null = raw ? JSON.parse(raw) : null;
    if (stored?.orderCode && (!code || code === stored.orderCode)) receipt = stored;
  } catch {}
  const origin=useSyncExternalStore(subscribe,()=>location.origin,()=>'');

  return <article className="commerce-panel order-receipt"><CheckCircle2 size={34} aria-hidden/>
    {receipt?<><h1>Miên Hương đã nhận đơn</h1><p>Thanh toán thử nghiệm thành công. Đơn đã được ghi nhận.</p><dl className="receipt-details">
      <dt>Mã đơn</dt><dd>{receipt.orderCode}</dd>
      <dt>Ngày muốn nhận</dt><dd>{receipt.deliveryDate.split('-').reverse().join('/')}</dd>
      {receipt.shipping&&<><dt>Phương thức giao</dt><dd>{receipt.shipping.name} · {formatPrice(receipt.shipping.fee)}</dd></>}
      {receipt.paymentMethod&&<><dt>Thanh toán</dt><dd>{receipt.paymentMethod}</dd></>}
      {receipt.discount>0&&<><dt>Ưu đãi Chạm Hương</dt><dd>−{formatPrice(receipt.discount)} · {receipt.voucherCode}</dd></>}
      <dt>Tổng mô phỏng</dt><dd>{formatPrice(receipt.totalAmount)}</dd>
    </dl>
    {receipt.lines?.map((line,index)=><div className="v2-receipt-line" key={index}><strong>{line.name} × {line.quantity} · {formatPrice(line.price*line.quantity)}</strong><p>{line.detail}</p>
      {line.kitId&&<><p>Voucher <strong>{discoveryVoucher.code}</strong> giảm {formatPrice(discoveryVoucher.amount)} cho đơn nến 180 g đầu tiên. Dùng email đã đặt bộ thử.</p><Link className="text-link" href={'/discover/'+line.kitId}>Mở trải nghiệm sau thử</Link>{origin&&<div className="v2-qr"><QRCodeSVG value={origin+'/discover/'+line.kitId} width={136} height={136} marginSize={4} title="Mã QR trải nghiệm sau thử"/></div>}</>}
    </div>)}
    <Link className="btn" href={'/orders/track?code='+receipt.orderCode}>Tra cứu đơn</Link></>:<><h1>Xác nhận đơn hàng</h1><p>Tra cứu bằng mã đơn và email đặt hàng của bạn.</p><Link className="btn" href={code ? '/orders/track?code='+encodeURIComponent(code) : '/orders/track'}>Tra cứu đơn</Link></>}
    <Link className="text-link" href="/">Về trang chủ</Link>
  </article>;
}

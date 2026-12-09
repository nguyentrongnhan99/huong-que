'use client';

import { useLocale, useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { useSyncExternalStore } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CheckCircle2 } from 'lucide-react';
import { orderDisplay } from '@/lib/order-display';
import { formatPrice } from '@/lib/data';
import { discoveryVoucher, qrPaymentMethod, type OrderReceiptData } from '@/lib/demo-checkout';
import { receiptKey } from '@/components/checkout-form';

const subscribe = () => () => {};
function getSnapshot(){try{return sessionStorage.getItem(receiptKey)}catch{return null}}
export function OrderReceipt({ code }: { code?: string }) {
  const t = useText();
  const display = orderDisplay(useLocale());
  const raw=useSyncExternalStore(subscribe,getSnapshot,()=>null);
  let receipt: OrderReceiptData | null = null;
  try {
    const stored: OrderReceiptData | null = raw ? JSON.parse(raw) : null;
    if (stored?.orderCode && (!code || code === stored.orderCode)) receipt = stored;
  } catch {}
  const origin=useSyncExternalStore(subscribe,()=>location.origin,()=>'');

  return <article className="commerce-panel order-receipt"><CheckCircle2 size={34} aria-hidden/>
    {receipt?<><h1>{t("Miên Hương đã nhận đơn")}</h1><p>{t("Miên Hương đã ghi nhận đơn hàng của bạn.")}</p><dl className="receipt-details">
      <dt>{t("Mã đơn")}</dt><dd>{receipt.orderCode}</dd>
      <dt>{t("Ngày muốn nhận")}</dt><dd>{receipt.deliveryDate.split('-').reverse().join('/')}</dd>
      {receipt.shipping&&<><dt>{t("Phương thức giao")}</dt><dd>{t(receipt.shipping.name)} · {formatPrice(receipt.shipping.fee)}</dd></>}
      {receipt.paymentMethod === qrPaymentMethod && <><dt>{t("Thanh toán")}</dt><dd>{t(qrPaymentMethod, "Order QR code")}{" " + t("· Chưa xác nhận")}</dd></>}
      {receipt.discount>0&&<><dt>{t("Ưu đãi Chạm Hương")}</dt><dd>−{formatPrice(receipt.discount)} · {receipt.voucherCode}</dd></>}
      <dt>{t("Tổng đơn hàng")}</dt><dd>{formatPrice(receipt.totalAmount)}</dd>
    </dl>
    {receipt.lines?.map((line,index)=><div className="v2-receipt-line" key={index}><strong>{display.name(line.name)} × {line.quantity} · {formatPrice(line.price*line.quantity)}</strong><p>{display.detail(line.detail).replace(/(\d)[ \u00a0\u202f]+g\b/g, '$1g')}</p>
      {line.kitId&&<><p>Voucher <strong>{discoveryVoucher.code}</strong>{" " + t("giảm") + " "}{formatPrice(discoveryVoucher.amount)}{" " + t("cho đơn nến 180g đầu tiên. Dùng email đã đặt bộ thử.")}</p><Link className="text-link" href={'/discover/'+line.kitId}>{t("Mở trải nghiệm sau thử")}</Link>{origin&&<div className="v2-qr"><QRCodeSVG value={origin+'/discover/'+line.kitId} width={136} height={136} marginSize={4} title={t("Mã QR trải nghiệm sau thử")}/></div>}</>}
    </div>)}
    <Link className="btn" href={'/orders/track?code='+receipt.orderCode}>{t("Tra cứu đơn")}</Link></>:<><h1>{t("Xác nhận đơn hàng")}</h1><p>{t("Tra cứu bằng mã đơn và email đặt hàng của bạn.")}</p><Link className="btn" href={code ? '/orders/track?code='+encodeURIComponent(code) : '/orders/track'}>{t("Tra cứu đơn")}</Link></>}
    <Link className="text-link" href="/">{t("Về trang chủ")}</Link>
  </article>;
}

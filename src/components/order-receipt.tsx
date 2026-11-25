'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { receiptKey } from '@/components/checkout-form';

const subscribe = () => () => {};

export function OrderReceipt() {
  const raw = useSyncExternalStore(subscribe, () => sessionStorage.getItem(receiptKey), () => null);
  const receipt = raw ? JSON.parse(raw) as { orderCode: string; totalAmount: number; deliveryDate: string } : null;

  return (
    <article className="commerce-panel order-receipt">
      <CheckCircle2 size={34} aria-hidden />
      {receipt ? (
        <>
          <h1>Miên Hương đã nhận đơn</h1>
          <p>Đơn mô phỏng đã được ghi nhận.</p>
          <dl className="receipt-details">
            <dt>Mã đơn hàng</dt><dd>{receipt.orderCode}</dd>
            <dt>Ngày nhận mong muốn</dt><dd>{receipt.deliveryDate.split('-').reverse().join('/')}</dd>
            <dt>Tổng giá mô phỏng</dt><dd>{formatPrice(receipt.totalAmount)}</dd>
          </dl>
          <Link className="btn" href={'/orders/track?code=' + receipt.orderCode}>Tra cứu đơn</Link>
        </>
      ) : (
        <><h1>Xác nhận đơn hàng</h1><p>Tra cứu bằng mã đơn và email đặt hàng của bạn.</p><Link className="btn" href="/orders/track">Tra cứu đơn</Link></>
      )}
      <Link className="text-link" href="/shop">Về cửa hàng</Link>
    </article>
  );
}

import type { Metadata } from 'next';
import { connection } from 'next/server';
import { CheckoutForm } from '@/components/checkout-form';
import { localDeliveryDate } from '@/lib/pricing';
export const metadata: Metadata = { title: 'Đặt hàng' };

export default async function Checkout() {
  await connection();
  const date = localDeliveryDate(1);
  return (
    <>
      <section className="page-hero"><h1>Hoàn tất đơn hàng</h1><p>Kiểm tra món quà của bạn và điền thông tin nhận hàng.</p></section>
      <section className="container section"><CheckoutForm date={date} /></section>
    </>
  );
}

import type { Metadata } from 'next';
import { connection } from 'next/server';
import { CheckoutForm } from '@/components/checkout-form';
export const metadata: Metadata = { title: 'Đặt hàng' };

export default async function Checkout() {
  await connection();
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(Date.now() + 86400000));
  return (
    <>
      <section className="page-hero"><h1>Hoàn tất đơn hàng</h1><p>Kiểm tra món quà của bạn và điền thông tin nhận hàng.</p></section>
      <section className="container section"><CheckoutForm date={date} /></section>
    </>
  );
}

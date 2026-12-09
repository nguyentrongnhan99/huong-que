import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { CheckoutForm } from '@/components/checkout-form';
import { localDeliveryDate } from '@/lib/pricing';
export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Đặt hàng') };
}

export default async function Checkout() {
  const t = await serverText();
  await connection();
  const date = localDeliveryDate(1);
  return (
    <>
      <section className="page-hero"><h1>{t("Hoàn tất đơn hàng")}</h1><p>{t("Kiểm tra món quà của bạn và điền thông tin nhận hàng.")}</p></section>
      <section className="container section"><CheckoutForm date={date} /></section>
    </>
  );
}

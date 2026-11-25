import type { Metadata } from 'next';
import { OrderTracking } from '@/components/order-tracking';

export const metadata: Metadata = { title: 'Tra cứu đơn hàng', robots: { index: false } };

export default async function TrackOrder({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return (
    <>
      <section className="page-hero"><h1>Tra cứu đơn hàng</h1><p>Dùng mã đơn và email bạn đã nhập khi đặt hàng.</p></section>
      <section className="container section commerce-narrow"><OrderTracking key={code} code={typeof code === 'string' ? code.slice(0, 48) : ''} /></section>
    </>
  );
}

import type { Metadata } from 'next';
import { OrderReceipt } from '@/components/order-receipt';

export const metadata: Metadata = { title: 'Xác nhận đơn hàng', robots: { index: false } };

export default async function OrderConfirmation({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return <section className="container section commerce-narrow"><OrderReceipt code={typeof code === 'string' ? code : undefined} /></section>;
}

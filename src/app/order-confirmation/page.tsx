import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { OrderReceipt } from '@/components/order-receipt';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Xác nhận đơn hàng'), robots: { index: false } };
}

export default async function OrderConfirmation({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return <section className="container section commerce-narrow"><OrderReceipt code={typeof code === 'string' ? code : undefined} /></section>;
}

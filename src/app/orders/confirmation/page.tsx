import type { Metadata } from 'next';
import { OrderReceipt } from '@/components/order-receipt';

export const metadata: Metadata = { title: 'Xác nhận đơn hàng', robots: { index: false } };

export default function OrderConfirmation() {
  return <section className="container section commerce-narrow"><OrderReceipt /></section>;
}

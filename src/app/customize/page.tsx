import type { Metadata } from 'next';
import { CandleCustomizer } from '@/components/candle-customizer';

export const metadata: Metadata = {
  title: 'Dệt Hương · Memory Scent Studio',
  description: 'Chọn ba lớp hương, tạo mẫu hũ gốm và gửi lời nhắn riêng cùng cây nến Miên Hương của bạn.',
};

export default function Customize() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow-light">Dệt Hương · Memory Scent Studio</span>
        <h1>Dệt ký ức thành mùi hương</h1>
        <p>Chọn ba lớp hương, đặt tên cho cây nến và gửi lại một lời nhắn. Xem mẫu hũ thay đổi ngay theo từng lựa chọn của bạn.</p>
      </section>
      <section className="container page-content">
        <CandleCustomizer />
      </section>
    </>
  );
}

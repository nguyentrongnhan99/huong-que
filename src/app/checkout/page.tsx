import type { Metadata } from 'next';
import { CheckoutForm } from '@/components/checkout-form';
export const metadata:Metadata={title:'Thanh toán'};
export default function Checkout(){return <><section className="page-hero"><span className="eyebrow-light">GỬI MÓN QUÀ LÊN ĐƯỜNG</span><h1>Thông tin thanh toán</h1><p>Chọn ngày nhận và thêm lời nhắn. QR ở trang này là bản mô phỏng thanh toán cho môi trường local.</p></section><section className="container page-content"><CheckoutForm/></section></>}

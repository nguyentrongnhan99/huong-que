import type { Metadata } from 'next';
import { CandleCustomizer } from '@/components/candle-customizer';
export const metadata:Metadata={title:'Tự thiết kế nến'};
export default function Customize(){return <><section className="page-hero"><span className="eyebrow-light">MỘT CHIẾC HŨ, CÂU CHUYỆN CỦA BẠN</span><h1>Tự tay chọn điều thân quen</h1><p>Từng lựa chọn sẽ cập nhật ngay vào mẫu xem trước và giá. Nghệ nhân hoàn thiện chiếc hũ theo thiết kế của bạn trong khoảng 7–10 ngày.</p></section><section className="container page-content"><CandleCustomizer/></section></>}

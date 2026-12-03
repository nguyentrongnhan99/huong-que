import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata:Metadata={title:'Refill · Kế hoạch tái sử dụng hũ'};
export default function Refill(){
  return <><section className="page-hero"><h1>Một vòng đời mới cho hũ nến</h1><p>Refill đang trong giai đoạn phát triển.</p></section>
  <section className="container section commerce-narrow"><div className="commerce-panel"><h2>Giữ lại chiếc hũ bạn yêu thích</h2><p>Miên Hương đang khảo sát lõi thay thế cho các hũ gốm. Để tương thích, lõi cần vừa đường kính, không chạm thành và được kiểm tra cùng hũ trước khi bán.</p><p>Trong lúc chờ, bạn có thể giữ hũ sạch, khô để đựng đồ nhỏ hoặc trang trí. Thông tin mẫu tương thích sẽ được công bố khi có kết quả kiểm nghiệm.</p><Link className="text-link" href="/about#gallery-gom">Khám phá thiết kế gốm</Link></div></section></>;
}

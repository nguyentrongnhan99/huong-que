import { studioGlazes,studioPatterns } from '@/lib/studio';
import type { Metadata } from 'next';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { imageUrl } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Về Miên Hương',
  description: 'Thương hiệu nến thơm kể chuyện ký ức Việt qua mùi hương, gốm và những lời nhắn riêng.',
};

export default function About() {
  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">VỀ MIÊN HƯƠNG</p>
        <h1>Gói hồn Việt, dệt miền ký ức</h1>
        <p>Miên Hương là thương hiệu nến thơm lấy cảm hứng từ đời sống Việt. Mỗi mùi hương là một cách lưu giữ nơi chốn, con người và những khoảnh khắc từng khiến ta thấy mình thuộc về.</p>
      </header>

      <section className="mh-prose mh-section" aria-label="Câu chuyện thương hiệu">
        <h2>Mùi hương đưa ta về đâu?</h2>
        <p>Có người nhớ một buổi chiều ngồi chờ bà nấu nước bồ kết. Có người nhớ gánh hoa qua ngõ, chén trà buổi sớm hay khói trầm chiều ba mươi. Miên Hương bắt đầu từ những ký ức như thế.</p>
        <p>Với Chạm Hương, bạn chọn ba cây nến nhỏ để tìm mùi mình yêu. Gửi Hương kể chuyện qua bốn bộ sưu tập về mái nhà, bốn mùa, phố thị và Tết. Dệt Hương dành cho những ai muốn chọn một mùi hoặc ba tầng sáp, thiết kế hũ và gửi một lời nhắn bằng mã QR.</p>
      </section>

      <section className="mh-shell mh-craft" aria-labelledby="mh-about-craft">
        <div className="mh-craft-image">
          <Image src={imageUrl('photo-1578749556568-bc2c40e68b61', 1200)} alt="Những món đồ gốm với các sắc men khác nhau" fill unoptimized sizes="(max-width: 800px) 90vw, 45vw" />
        </div>
        <div className="mh-craft-copy">
          <p className="mh-overline">GỐM VÀ HỌA TIẾT VIỆT</p>
          <h2 id="mh-about-craft">Hoài niệm trong hơi thở hiện đại</h2>
          <p>Hũ nến lấy cảm hứng từ dáng trụ, nắp phẳng và sắc men gốm Bát Tràng. Những hình ảnh như ấm trà, hoa bưởi, cánh diều đi vào thiết kế bằng đường nét gọn gàng của hôm nay.</p>
          <Link className="mh-text-link" href="#gallery-gom">Khám phá hũ gốm và bao bì <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="container section" id="gallery-gom"><h2>Bảng men gốm</h2>
        <p>Dáng hũ trụ thẳng và nắp phẳng lấy cảm hứng từ gốm Bát Tràng. Bảng màu dưới đây là minh họa.</p>
        <div className="v2-gallery">{studioGlazes.map(glaze=><div key={glaze.id}><span style={{background:glaze.color}}/><strong>{glaze.name}</strong></div>)}</div>
        <p>Họa tiết dự kiến: {studioPatterns.map(item=>item.name.toLowerCase()).join(', ')}.</p>
        <Link className="text-link" href="/studio">Thử màu men trong Studio</Link>
      </section>
      <section className="mh-home-studio">
        <div className="mh-shell mh-section mh-studio-intro">
          <div>
            <h2>Giữ lại một câu chuyện</h2>
            <p>Chọn một hũ nến để đọc câu chuyện của Miên Hương, hoặc tạo một lời nhắn dành cho người bạn muốn nhớ đến.</p>
          </div>
          <div className="mh-actions">
            <Link className="mh-button mh-button-light" href="/stories">Đọc chuyện của hương</Link>
            <Link className="mh-button mh-button-light" href="/studio">Bắt đầu Dệt Hương</Link>
          </div>
        </div>
      </section>
    </>
  );
}

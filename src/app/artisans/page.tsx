import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Gốm và bao bì' };

export default function Craft() {
  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">CẢM HỨNG GỐM VIỆT</p>
        <h1>Từ màu đất đến nét men</h1>
        <p>Dáng hũ gốm tròn, thành thẳng, nắp phẳng và sắc men bóng gợi lại vẻ thân thuộc của gốm Bát Tràng.</p>
      </header>
      <section className="mh-prose mh-section" aria-label="Thiết kế hũ và hộp nến">
        <h2>Sắc men</h2>
        <p>Miên Hương chọn các sắc trắng ngà, vàng rơm nhạt, nâu da lươn, nâu đỏ trầu, xanh rêu, xanh men ngọc và trắng ngà vẽ lam để gợi nhớ màu đất, màu lá và vật dụng trong nhà.</p>
        <h2>Họa tiết</h2>
        <p>Hoa sen, hoa bưởi, hoa cúc, hoa sữa, ấm trà, xe đạp, bông lúa, đống rơm, cánh diều và chim én là những hình ảnh được đưa vào thiết kế hũ.</p>
        <h2>Hộp quà</h2>
        <p>Mỗi bộ sưu tập có hộp giấy màu và họa tiết riêng. Những thiết kế quà tặng lấy cảm hứng từ mái nhà truyền thống, cửa chớp, tranh phong cảnh nhiều lớp và hộp bát giác. Bạn có thể xem các mẫu hộp áp dụng trên trang từng sản phẩm.</p>
        <div className="mh-actions">
          <Link className="mh-button" href="/customize">Chọn men và họa tiết</Link>
          <Link className="mh-text-link" href="/collections">Khám phá bộ sưu tập</Link>
        </div>
      </section>
    </>
  );
}

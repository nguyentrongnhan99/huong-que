import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Chính sách' };

export default function Policies() {
  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">MIÊN HƯƠNG</p>
        <h1>Chính sách trải nghiệm</h1>
        <p>Thông tin về đơn trải nghiệm, giá, giao hàng và lời nhắn cá nhân.</p>
      </header>
      <section className="mh-prose mh-section" aria-label="Chính sách đặt hàng và sử dụng">
        <h2>Giá và thông số sản phẩm</h2>
        <p>Giá và quy cách trên website được dùng cho trải nghiệm đặt hàng. Kích thước hũ, thời gian cháy và độ lan tỏa là thông số dự kiến, cần được xác nhận qua thử nghiệm sản phẩm.</p>
        <h2>Thanh toán và giao hàng</h2>
        <p>Thanh toán mô phỏng cho phép bạn hoàn thành hành trình mua hàng mà không chuyển tiền. Đơn tạo trên website dùng để trải nghiệm xác nhận và tra cứu. Ngày giao bạn chọn là thông tin mô phỏng.</p>
        <h2>Đổi trả</h2>
        <p>Chính sách đổi trả cho giao dịch thực tế sẽ được cập nhật khi Miên Hương mở bán.</p>
        <h2>Lời nhắn cá nhân qua QR</h2>
        <p>Người có đường dẫn hoặc quét được mã QR có thể mở lời nhắn gắn với cây nến. Chỉ đưa vào lời nhắn những nội dung bạn muốn người nhận xem hoặc nghe. Câu chuyện cá nhân được tách khỏi thư viện Chuyện của hương.</p>
        <div className="mh-actions">
          <Link className="mh-text-link" href="/faq">Câu hỏi thường gặp</Link>
          <Link className="mh-text-link" href="/orders/track">Tra cứu đơn hàng</Link>
        </div>
      </section>
    </>
  );
}

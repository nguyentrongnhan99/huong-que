import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Câu hỏi thường gặp' };

const questions = [
  ['Nên bắt đầu từ dòng nến nào?', 'Chọn Chạm Hương nếu bạn muốn thử ba mùi trước. Gửi Hương có các hũ nến 180g thiết kế sẵn theo chủ đề. Dệt Hương giúp bạn tạo một cây nến 180g từ câu chuyện của riêng mình.'],
  ['Chạm Hương có phải là một cây nến ba lớp?', 'Bộ Chạm Hương gồm ba cây nến nhỏ 20g riêng biệt. Trong Dệt Hương, ba mùi được xếp thành ba lớp sáp của cùng một hũ nến.'],
  ['Ba tầng của Dệt Hương có ý nghĩa gì?', 'Tầng trên mở đầu câu chuyện, tầng giữa nối tiếp và tầng dưới khép lại. Bạn có thể đổi thứ tự trước khi thêm vào giỏ. Độ rõ nét của quá trình chuyển mùi giữa các tầng cần được kiểm nghiệm trên sản phẩm thực tế.'],
  ['Mã QR trên hũ nến mở nội dung gì?', 'QR của Gửi Hương dẫn đến câu chuyện của bộ sưu tập. QR của Dệt Hương mở lời nhắn hoặc bản ghi âm mà người tặng chọn chia sẻ.'],
  ['Mở lời nhắn QR bằng điện thoại như thế nào?', 'Mở camera, hướng vào mã QR và chạm vào thông báo hiện lên. Nếu có lời nhắn bằng giọng nói, bấm phát trên trang vừa mở.'],
  ['Cách chăm sóc nến trong hũ gốm?', 'Đặt hũ trên mặt phẳng chịu nhiệt, tránh gió lùa và vật dễ cháy. Cắt bấc khoảng 5mm trước khi đốt. Dập nến trước khi rời phòng và để hũ nguội trước khi chạm hoặc đậy nắp.'],
  ['Tôi có mất tiền khi đặt hàng trên website?', 'Luồng thanh toán hiện dùng để trải nghiệm quá trình đặt hàng. Website không thu tiền hoặc yêu cầu thông tin thẻ.'],
] as const;

export default function FAQ() {
  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">HƯỚNG DẪN</p>
        <h1>Câu hỏi thường gặp</h1>
        <p>Từ khi chọn mùi đến lúc quét mã QR và mở lời nhắn.</p>
      </header>
      <section className="mh-prose mh-section mh-faq" aria-label="Giải đáp thắc mắc">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <div className="mh-actions">
          <Link className="mh-text-link" href="/policies">Xem chính sách</Link>
          <Link className="mh-text-link" href="/contact">Liên hệ</Link>
        </div>
      </section>
    </>
  );
}

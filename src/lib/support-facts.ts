import { discoveryVoucher } from './demo-checkout';
import { getPackaging } from './packaging';
import { pricing, shippingOptions } from './pricing';
import { studioGlazes, studioPatterns } from './studio';
import type { Locale } from './locale';

export type SupportFact = { href: string; title: string; answer: string };

export function supportMoney(amount: number, language: Locale) {
  return language === 'en'
    ? `${amount.toLocaleString('en-US')} VND`
    : `${amount.toLocaleString('vi-VN')} ₫`;
}

export function supportFacts(language: Locale) {
  const en = language === 'en';
  const cost = (amount: number) => supportMoney(amount, language);
  const fact = (href: string, viTitle: string, enTitle: string, vi: string, english: string): SupportFact =>
    ({ href, title: en ? enTitle : viTitle, answer: en ? english : vi });
  const giftPrice = cost(getPackaging('gift')?.price ?? 59000);
  const standardShipping = cost(shippingOptions[0].fee);
  const scheduledShipping = cost(shippingOptions[1].fee);
  return {
    discovery: fact('/cham-huong', 'Chạm Hương', 'Chạm Hương · Discovery Set',
      `**Chạm Hương** giá ${cost(pricing.discovery)}. Bạn chọn ba mùi trong danh sách có mẫu thử và nhận ba nến riêng, mỗi nến 20g, để thử từng mùi trước khi chọn hũ lớn.`,
      `**Chạm Hương** costs ${cost(pricing.discovery)}. Choose three available sample scents and get three separate 20g candles to try before buying a full-size jar.`),
    studio: fact('/studio', 'Dệt Hương', 'Dệt Hương · Memory Studio',
      `**Dệt Hương** là nến riêng 180g, từ ${cost(pricing.studio)}. Bạn có thể bắt đầu từ một ký ức hoặc sở thích, rồi chọn 1–3 tầng hương, màu sáp, men gốm và họa tiết.`,
      `**Dệt Hương** is one personalized 180g candle, from ${cost(pricing.studio)}. Start with a memory or your preferences and choose one to three scent layers, wax colors, glaze, and a pattern.`),
    catalog: fact('/collections', 'Gửi Hương', 'Gửi Hương · Shop',
      `**Gửi Hương** là nến 180g đã phối sẵn. Bạn có thể chọn mùi nguyên bản hoặc xem bốn bộ sưu tập Nếp Nhà Xưa, Hương Niên, Phố Thị và Tết Sum Vầy. Giá và tình trạng hiển thị ở từng mẫu.`,
      '**Gửi Hương** offers ready-designed 180g candles. Choose Original Fragrances or browse Nếp Nhà Xưa, Hương Niên, Phố Thị, and Tết Sum Vầy. Each listing shows its price and availability.'),
    voice: fact('/studio', 'Lời nhắn thoại trong Dệt Hương', 'Voice messages in Dệt Hương',
      'Trong **Dệt Hương**, bạn có thể ghi âm tối đa **29 giây** hoặc tải tệp âm thanh lên. Đặt mã QR ở mặt sau hũ hoặc trên nhãn rời. Người nhận quét mã để nghe lời nhắn.',
      'In **Dệt Hương**, record up to **29 seconds** or upload an audio file. Put its QR code on the back of the jar or a separate tag so the recipient can scan it to listen.'),
    card: fact('/studio', 'Thiệp trong Dệt Hương', 'Cards in Dệt Hương',
      'Bạn có thể thêm lời nhắn viết tối đa **200 ký tự** vào thiệp trong Dệt Hương. Lời nhắn trên thiệp và bản thu âm qua QR được lưu riêng.',
      'Dệt Hương lets you add a written card message of up to **200 characters**. The card text is separate from the audio recording linked by QR.'),
    packing: fact('/studio', 'Bao bì', 'Packaging',
      `Hộp giấy tiêu chuẩn đã gồm trong giá. Hộp quà tặng cộng **${giftPrice}**. Bạn có thể xem các mẫu hộp trong bước **Gói quà** của Dệt Hương.`,
      `The standard paper box is included. The gift box adds **${giftPrice}**. Browse the designs in Dệt Hương’s packaging step.`),
    glaze: fact('/studio', 'Men gốm và họa tiết', 'Glazes and patterns',
      `Dệt Hương dùng một dáng hũ. Bạn chọn trong ${studioGlazes.length} màu men và ${studioPatterns.length} họa tiết, hoặc để men trơn.`,
      `Dệt Hương uses one jar shape. Choose from ${studioGlazes.length} glazes and ${studioPatterns.length} patterns, or leave the glaze plain.`),
    voucher: fact('/cham-huong', 'Ưu đãi Chạm Hương', 'Discovery Set voucher',
      `Bộ thử Chạm Hương có mã **${discoveryVoucher.code}** giảm **${cost(discoveryVoucher.amount)}** cho đơn nến 180g đầu tiên. Dùng đúng email đã đặt bộ thử và nhập mã lúc thanh toán.`,
      `Use **${discoveryVoucher.code}** for **${cost(discoveryVoucher.amount)}** off the first 180g candle order after a Discovery Set purchase. Enter it at checkout with the email used for that set.`),
    deliveryFee: fact('/checkout', 'Phí giao khi đặt hàng', 'Shipping fees at checkout',
      `Khi đặt hàng, **giao tiêu chuẩn** là ${standardShipping} và **hẹn ngày nhận** là ${scheduledShipping}. Tổng tiền hiển thị trước khi xác nhận đơn.`,
      `At checkout, **standard delivery** is ${standardShipping} and **scheduled delivery** is ${scheduledShipping}. The total is shown before you confirm the order.`),
    deliveryTime: fact('/policies#van-chuyen', 'Thời gian giao', 'Delivery estimates',
      'Chính sách ước tính vận chuyển sau khi bàn giao là **1–2 ngày làm việc** ở nội thành TP.HCM và **2–5 ngày làm việc** ở các tỉnh, thành khác. Thời gian chuẩn bị sản phẩm được tính riêng.',
      'After dispatch, the policy estimates **1–2 business days** in central Ho Chi Minh City and **2–5 business days** for other provinces and cities. Preparation time is separate.'),
    payment: fact('/policies#thanh-toan', 'Thanh toán', 'Payment',
      'Mã QR ở bước thanh toán hiển thị mã đơn và số tiền. Trạng thái thanh toán được theo dõi riêng với xác nhận đặt hàng. Bạn kiểm tra trạng thái qua trang tra cứu hoặc liên hệ Miên Hương nếu cần đối chiếu.',
      'The checkout QR shows the order reference and amount. Payment status is tracked separately from order confirmation. Check order tracking or contact Miên Hương to verify.'),
    orderTracking: fact('/orders/track', 'Tra cứu đơn hàng', 'Track an order',
      'Bạn nhập **mã đơn** và **email đặt hàng** ngay trên trang **Tra cứu đơn hàng** để xem trạng thái. Chatbot không xem được trạng thái của từng đơn.',
      'Use your **order code** and **checkout email** on the **Track an order** page. The chat has no access to the status of individual orders.'),
    review: fact('/orders/track', 'Đánh giá sau khi giao', 'Reviews after delivery',
      'Khi đơn được đánh dấu **Đã giao**, bạn có thể đánh giá sản phẩm đã mua từ lịch sử đơn hàng. Nếu đặt không cần tài khoản, mở trang tra cứu bằng mã đơn và email đặt hàng.',
      'Once the order is marked **Delivered**, review the purchased product from your order history. For a guest order, use its code and checkout email on the tracking page.'),
    return: fact('/policies#doi-tra', 'Đổi trả và hoàn tiền', 'Returns and refunds',
      'Miên Hương xem xét đổi trả khi sản phẩm hư hỏng, bị giao sai hoặc khác thiết kế đã xác nhận. Nếu phát hiện ngay khi nhận, hãy liên hệ trong **48 giờ** và chuẩn bị mã đơn, mô tả và ảnh hoặc video nếu có.',
      'Miên Hương considers returns for damaged or incorrect items, including candles that differ from the confirmed design. For issues visible on arrival, contact the team within **48 hours** with the order code, a description, and photos or video if available.'),
    cancel: fact('/policies#doi-tra', 'Thay đổi hoặc hủy đơn', 'Order changes and cancellation',
      'Bạn có thể yêu cầu thay đổi hoặc hủy trước khi đơn được đóng gói hoặc bắt đầu làm. Với nến cá nhân hóa đang chế tác, Miên Hương xem xét theo tiến độ thực tế.',
      'You may request changes or cancellation before packing or production starts. For personalized orders already in production, Miên Hương reviews the request based on progress.'),
    burnTime: fact('/faq', 'Thời lượng đốt', 'Burn time',
      'Trang nến 180g ghi thời lượng đốt tham khảo **25–45 giờ**. Mỗi lần thắp tối đa **4 giờ** và thời lượng thực tế còn tùy cách sử dụng.',
      'The 180g product pages give an estimated total burn time of **25–45 hours**. Burn for at most **4 hours per session**. Actual burn time varies.'),
    candleCare: fact('/faq', 'Cách dùng nến', 'Candle care',
      'Cắt bấc còn khoảng **5–6 mm**, đặt nến trên bề mặt chịu nhiệt, tránh gió lùa và đồ dễ cháy. Luôn quan sát khi đốt và tắt nến sau tối đa **4 giờ** mỗi lần.',
      'Trim the wick to about **5–6 mm**, use a heat-resistant surface, and keep the candle away from drafts and flammable objects. Keep it in view and burn for at most **4 hours** per session.'),
    storage: fact('/faq', 'Bảo quản nến', 'Candle storage',
      'Để nến ở nơi khô mát, tránh nắng trực tiếp. Chờ sáp nguội hẳn rồi đậy nắp để hạn chế bụi.',
      'Keep the candle in a cool, dry spot away from direct sun. Let the wax cool completely before putting the lid back on.'),
    contact: fact('/contact', 'Liên hệ Miên Hương', 'Contact Miên Hương',
      'Bạn có thể dùng biểu mẫu liên hệ trên website hoặc gửi email **nenthom@mienhuong.vn**. Giờ hỗ trợ là **8:00–21:00**, từ thứ Hai đến Chủ Nhật.',
      'Use the contact form or email **nenthom@mienhuong.vn**. Support is available **8:00–21:00**, Monday to Sunday.'),
    privacy: fact('/policies#bao-mat', 'Chính sách bảo mật', 'Privacy policy',
      'Website công bố cách dùng và bảo vệ dữ liệu trong Chính sách bảo mật. Với lời nhắn thoại, ai có mã QR hoặc đường dẫn đều có thể nghe bản ghi.',
      'The website describes how data is used and protected in the privacy policy. Anyone with a voice message’s QR code or link can play it.'),
    bulk: fact('/contact', 'Báo giá quà tặng doanh nghiệp', 'Corporate gift quotes',
      'Nếu cần đặt số lượng lớn hoặc quà doanh nghiệp, gửi số lượng, yêu cầu thiết kế và ngày cần nhận qua trang liên hệ để Miên Hương báo giá và thời gian chuẩn bị.',
      'For bulk or corporate gifts, share the quantity, design requirements and desired date through the contact form to get a quote and preparation estimate.'),
    materials: fact('/about', 'Chất lượng sản phẩm', 'Product quality',
      'Website giới thiệu nến làm từ **sáp đậu nành** và hũ gốm Bát Tràng ở Gửi Hương, Dệt Hương. Mẫu Chạm Hương dùng hũ nhôm.',
      'The website describes **soy wax**, with Bát Tràng ceramic jars for Gửi Hương and Dệt Hương. Chạm Hương samples come in aluminum tins.'),
  };
}

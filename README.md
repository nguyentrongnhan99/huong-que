# Miên Hương

Cửa hàng nến thơm mang ký ức Việt. Website có Chạm Hương (bộ thử), Gửi Hương (nến bộ sưu tập) và Dệt Hương (nến cá nhân hóa). Giá tham chiếu lần lượt là 89.000 ₫, 215.000 ₫ và từ 309.000 ₫. Phí giao, nâng cấp hộp và xác nhận đơn được mô phỏng.

[Website trên Vercel](https://huong-que-sigma.vercel.app/) · [Mã nguồn GitHub](https://github.com/nguyentrongnhan99/huong-que) · [Sitemap](https://huong-que-sigma.vercel.app/sitemap.xml)

## Chạy trên máy

Cần Node.js, npm và Docker Desktop. Trong thư mục dự án, chạy:

```powershell
npm install
npm run demo
```

Mở [localhost:3000](http://localhost:3000). Lệnh demo chuẩn bị MySQL và đọc cấu hình từ `.env.local`. Khi cần kiểm tra bản build, chạy `npm run build` rồi `npm run start`.

Vercel dùng TiDB. Cấu hình phía máy chủ gồm `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_SSL=true`, `AUTH_SECRET` và `ADMIN_EMAILS` nếu cần quyền quản trị. Biến môi trường được lưu trong cấu hình dự án Vercel.

## Nội dung và sản phẩm

- `src/lib/mien-huong.ts` quản lý 4 bộ sưu tập, 16 nến phối hương và 14 nến nguyên bản, câu chuyện, ảnh, bao bì và trạng thái bộ thử của từng SKU.
- `src/lib/scent-profile.ts` cung cấp nhóm hương, độ đậm, cảm xúc và dịp tặng cho bộ lọc và Scent Finder.
- `src/lib/studio.ts` chứa thư viện mùi, gợi ý công thức và phân loại công thức đã kiểm nghiệm, bảng 12 màu sáp, 7 màu men và tổ hợp họa tiết. Cấu hình này cần được đối chiếu lại khi Content bàn giao ma trận duyệt.
- `src/lib/pricing.ts` và `src/lib/packaging.ts` chứa giá cơ bản, phí giao mô phỏng và phụ phí hộp.
- `src/app/page.tsx` và `src/app/about/page.tsx` chứa phần giới thiệu thương hiệu. Thay ảnh minh họa tại hai trang này và danh mục khi có bộ ảnh chính thức.
- `MIEN_HUONG_CONTACT_EMAIL` và `MIEN_HUONG_SOCIAL_URL` là các cấu hình thông tin công khai tùy chọn.
- `NEXT_PUBLIC_SITE_URL` là tên miền dùng trong sitemap và QR thương hiệu khi thay domain.

## Lưu trữ và vận hành

- `database/schema.sql` dùng để khởi tạo từ đầu. Với database đã chạy bản cũ, dùng `database/mien-huong-migration.sql` để tạo thêm bảng QR cá nhân và đánh giá. Chạy trên database ứng dụng `huong_que`.
- QR thương hiệu dẫn đến `/stories/[slug]`. QR cá nhân dẫn đến `/memory/[id]`. Người có đường dẫn có thể mở lời nhắn, truyện được chọn chia sẻ hoặc bản ghi âm.
- QR bộ thử trên xác nhận đơn dẫn đến `/discover/[kitId]`. Đường dẫn chỉ hiển thị các mùi đã chọn trong bộ thử.
- Tài khoản có lịch sử đặt hàng. Khách cũng có thể tra cứu bằng mã đơn và email. Quản trị viên chỉnh trạng thái ở `/admin`.
- Bản nháp Studio và giỏ lưu trên trình duyệt đang dùng. Analytics demo chỉ lưu tên sự kiện và thời điểm trên trình duyệt.

## Trạng thái nghiệm thu

- **Hoạt động** — Trang chủ và điều hướng, tìm kiếm, lọc và sắp xếp sản phẩm, trang chi tiết, chọn ba mẫu từ mùi nguyên bản hoặc bộ sưu tập, Scent Finder, Studio sáu bước, xem hũ 360° và mặt cắt, lưu/khôi phục nháp, chỉnh giỏ và hoàn tác, QR lời nhắn, QR sau thử, thư viện chuyện hương, gallery, đánh giá qua tài khoản, FAQ và trang hỗ trợ.
- **Mô phỏng** — Giá, công thức và màu sản xuất, tổ hợp men–họa tiết, mẫu hộp, phí giao và đặt đơn. Form liên hệ và báo giá chỉ xác nhận dữ liệu ngay trên trang.
- **Chưa triển khai** — Thanh toán thật, giao hàng, quy trình refill, CRM, đồng bộ bản nháp, tồn kho, xác minh người mua trong đánh giá và quyền truy cập QR bằng PIN.

## Nhật ký kiểm thử

- Build Next.js/TypeScript và lint. Kiểm tra 16 đường dẫn cùng trang 404 trên bản build cục bộ.
- Thử trên trình duyệt luồng đổi màu, chuyển tầng kèm màu, lưu nháp, tải lại và khôi phục. Kiểm tra bộ thử đủ ba mẫu, giỏ, hoàn tác khi xóa và phí giao trên màn hình nhỏ.
- Kiểm tra API MySQL với dữ liệu tổng hợp. Xác nhận chặn lớp sáp và bộ thử sai, giá được tính lại ở máy chủ, gửi lại yêu cầu giữ cùng mã đơn, mã QR trả đúng ba mẫu, link sai có lựa chọn thủ công. Kiểm tra trang QR chỉ chia sẻ nội dung đã bật và API âm thanh trả đúng yêu cầu byte range.
- Chờ bộ ảnh, logo, SKU và thông số mùi được duyệt, công thức và màu đã thử đốt, ma trận gốm/hộp, thời gian làm, chính sách và liên hệ chính thức. Nghiệm thu T12 với 8–10 người cần nhóm thử trực tiếp.

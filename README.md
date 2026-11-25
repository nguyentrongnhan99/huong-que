# Miên Hương

Website giới thiệu nến thơm tiếng Việt, theo phong cách Modern Nostalgia. Ba dòng chính là Chạm Hương (bộ thử), Gửi Hương (nến bộ sưu tập) và Dệt Hương (nến cá nhân hóa).

## Chạy trên máy

Cần Node.js, npm và Docker Desktop. Trong thư mục dự án, chạy:

```powershell
npm install
npm run demo
```

Mở [localhost:3000](http://localhost:3000). Lệnh demo chuẩn bị MySQL và đọc cấu hình từ `.env.local`. Website dùng TiDB khi triển khai trên Vercel; biến MySQL và `AUTH_SECRET` được đặt trên trang quản trị Vercel.

## Nội dung và sản phẩm

- `src/lib/mien-huong.ts`: 4 bộ sưu tập, 16 sản phẩm, mùi hương, câu chuyện, giá, ảnh, bao bì và quyền xuất hiện trong bộ thử (`mini`).
- `src/lib/studio.ts`: thư viện mùi riêng cho xưởng, từ khóa gợi ý, thứ tự các tầng, bảng men, họa tiết và nơi ghi các phối hợp cần loại trừ khi có kết quả thử nghiệm.
- `src/lib/packaging.ts`: tên, mô tả và phụ phí từng loại hộp. Giá hộp đặc biệt là mức mô phỏng vì brief chưa quy định.
- `src/app/page.tsx` và `src/app/about/page.tsx`: nội dung giới thiệu thương hiệu. Khi có ảnh chính thức, thay ảnh trong danh mục và các vị trí này.
- `MIEN_HUONG_CONTACT_EMAIL`, `MIEN_HUONG_SOCIAL_URL` (tùy chọn): địa chỉ liên hệ công khai và đường dẫn mạng xã hội chính thức.
- `NEXT_PUBLIC_SITE_URL` (tùy chọn): địa chỉ website dùng để tạo QR thương hiệu nếu thay tên miền.

## Lưu trữ và vận hành

- `database/schema.sql` dùng để khởi tạo từ đầu. Với database đã chạy bản cũ, dùng `database/mien-huong-migration.sql` để tạo thêm bảng QR cá nhân và đánh giá. Chạy trên database ứng dụng `huong_que`.
- QR thương hiệu dẫn đến `/scents/[slug]`. QR cá nhân dẫn đến `/memory/[id]` và không xuất hiện trong danh mục câu chuyện. Người có đường dẫn có thể mở nội dung đã chọn chia sẻ.
- Tài khoản có lịch sử đặt hàng. Khách cũng có thể tra cứu bằng mã đơn và email. Quản trị viên chỉnh trạng thái ở `/admin`.
- Danh sách yêu thích và bản thiết kế lưu trên trình duyệt đang dùng.
- Giá sản phẩm và thời lượng cháy là thông số dự kiến. Đặt hàng và thanh toán chạy ở chế độ mô phỏng.

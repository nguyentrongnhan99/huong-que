# Hương Quê — chạy demo MySQL bằng một lệnh

Website dùng Next.js App Router, TypeScript, Tailwind CSS và MySQL. Đăng ký/đăng nhập, danh mục, câu chuyện mùi hương, đơn hàng và email nhận tin đều lưu qua API server vào MySQL. Mật khẩu được băm bằng bcrypt; phiên đăng nhập dùng cookie HttpOnly. Thanh toán QR chỉ mô phỏng.

## Chạy demo nhanh

Máy cần có Node.js/npm và Docker Desktop. Trên máy này Docker Desktop đã cài sẵn. MySQL Server và MySQL Workbench không cần cài riêng.

1. Mở **VS Code**, chọn **File → Open Folder…**, mở `D:\webfree`.
2. Chọn **Terminal → New Terminal**.
3. Chạy lệnh:

```powershell
npm run demo
```

Lệnh này tự cài npm packages nếu thiếu, tạo `AUTH_SECRET` ngẫu nhiên trong `.env.local` nếu chưa có, khởi động Docker Desktop ở nền nếu chưa chạy, bật container MySQL, đợi database sẵn sàng, tạo/kiểm tra bảng, nạp dữ liệu mẫu và chạy Next.js.

4. Khi Terminal hiện địa chỉ, mở **http://localhost:3000**.
5. Để dừng website, nhấn **Ctrl+C** trong Terminal. Container MySQL tiếp tục chạy nền và giữ dữ liệu trong Docker volume; lần sau chỉ cần chạy lại `npm run demo`.

Ở lần đầu, Docker cần tải image MySQL nên có thể mất vài phút và cần Internet. Nếu Docker Desktop hiện màn hình thiết lập/điều khoản lần đầu, hoàn tất bước đó một lần rồi chạy lại lệnh. Docker Desktop phải đang cài trên máy; MySQL Workbench không tham gia luồng chạy.

## Thử nhanh các chức năng

1. Mở `/shop`, lọc mùi hương/vùng miền/dịp tặng và chọn sample.
2. Mở `/customize`, đổi kích thước, hình dáng, màu men, họa tiết, mùi, hộp quà/thiệp; xem trước và giá sẽ cập nhật.
3. Thêm sản phẩm vào giỏ, mở `/cart`, rồi điền checkout tại `/checkout`. Ngày giao cần ở tương lai. Nút xác nhận QR tạo đơn demo trong MySQL, không thu tiền.
4. Đăng ký email ở footer để ghi vào bảng `subscriptions`.
5. Mở `/auth/register`, tạo tài khoản `admin@huongque.local` với mật khẩu ít nhất 8 ký tự. Email này được cấp quyền Admin theo cấu hình mặc định.
6. Mở `/admin` để xem người dùng, đơn demo, đơn vừa đặt và email nhận tin.

Dữ liệu seed có 6 nến, 6 câu chuyện mùi hương, 3 email và 3 đơn hư cấu (`example.com`). `database/seed.sql` dùng `INSERT IGNORE`, nên chạy lại không nhân bản các dòng mẫu.

## `.env.local` và MySQL

`npm run demo` tự điền các giá trị demo còn trống trong `.env.local`:

```env
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3307
MYSQL_USER=root
MYSQL_PASSWORD=huongque_demo_root_password
MYSQL_DATABASE=huong_que
AUTH_SECRET=<tự sinh ngẫu nhiên>
ADMIN_EMAILS=admin@huongque.local
```

`docker-compose.yml` chỉ bind database vào `127.0.0.1:3307`, không mở MySQL ra mạng. Tên database, cổng, user, password và email Admin có thể đổi trong `.env.local`; nếu đổi cấu hình Docker, khởi động lại bằng `npm run demo`. Không chia sẻ `AUTH_SECRET` hoặc mật khẩu thật. Mật khẩu mặc định chỉ dành cho container demo trên máy local, không dùng cho máy chủ public.

## Dùng MySQL Server đã cài sẵn thay Docker

Luồng một lệnh ở trên dành cho Docker. Nếu muốn dùng MySQL Server Windows đã có, chạy `database/schema.sql` và `database/seed.sql` bằng công cụ MySQL bất kỳ một lần, đặt `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` trong `.env.local` theo server đó, tạo `AUTH_SECRET`, rồi chạy:

```powershell
npm install
npm run dev
```

Bạn không cần Workbench bắt buộc; hai file `.sql` cũng chạy được bằng MySQL Shell/CLI.

## Cấu trúc database

- `database/schema.sql`: tạo database `huong_que` và bảng `products`, `scent_stories`, `users`, `orders`, `subscriptions`.
- `database/seed.sql`: nạp dữ liệu mẫu.
- `docker-compose.yml`: chạy MySQL 8.4 local, ánh xạ cổng host 3307 và lưu dữ liệu qua named volume.
- `scripts/demo.mjs`: tự chuẩn bị môi trường, chờ Docker/MySQL, khởi tạo schema/seed và chạy Next.js.

Đăng ký người dùng qua trang Auth để bcrypt băm mật khẩu; không seed tài khoản bằng SQL. QR thanh toán là giao diện mô phỏng, video nghệ nhân là chỗ đặt video, và form liên hệ chưa gửi email.

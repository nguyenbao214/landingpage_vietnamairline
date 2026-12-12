---
name: build-travel-website
description: >-
  Builds or updates the pure HTML, CSS, and Vanilla JavaScript Vietnam airlines
  travel website according to the workspace PRD, design system, and data schema.
  Use this skill when the user asks to generate, implement, extend, or verify
  pages of the Vietnam airlines website.
---

# Build Vietnam Airlines Travel Website

Hướng dẫn quy trình chuẩn để Antigravity tạo và kiểm thử website **Vietnam airlines** bằng HTML, CSS, JavaScript thuần (không backend).

## Bước 1: Đọc đầy đủ tài liệu đặc tả
Trước khi tạo hoặc sửa bất kỳ tệp nào, đọc các tài liệu sau:
1. [AGENTS.md](../../../AGENTS.md) — Quy tắc chung, cấu trúc thư mục, tài nguyên ảnh hiện có.
2. [docs/PRD.md](../../../docs/PRD.md) — Yêu cầu chi tiết cho từng trang và luồng điều hướng.
3. [docs/DESIGN_SYSTEM.md](../../../docs/DESIGN_SYSTEM.md) — Bảng màu (`#006494`, nền trắng) và layout.
4. [docs/DATA_SCHEMA.md](../../../docs/DATA_SCHEMA.md) — Cấu trúc dữ liệu mẫu và `localStorage`.

## Bước 2: Kiểm tra tài nguyên ảnh
- Xác nhận các logo trong thư mục `images/`:
  - `images/logo-vietnamairlines.png`
  - `images/logo-vietjet-air-vector.png`
  - `images/singaporeairlines.png`
- Tạo ảnh thumbnail `600x400` (SVG nội bộ hoặc ảnh có sẵn) cho 8 tour du lịch trong `images/tours/` để đảm bảo không có ảnh lỗi (`404`).

## Bước 3: Xây dựng nền tảng dùng chung
1. `css/style.css` và `css/pages.css`: Khai báo CSS variables theo `DESIGN_SYSTEM.md`, layout 2 cột cho `flights.html` và `tours.html`, grid 4 cột cho 8 tour nổi bật ở `index.html`, responsive cho mobile.
2. `js/data/airlines.js`, `js/data/flights.js`, `js/data/tours.js`: Tạo dữ liệu mẫu phong phú, đúng schema.
3. `js/utils/storage.js` và `js/utils/format.js`: Quản lý `vna_cart`, `vna_search` trong `localStorage` và định dạng tiền VND, ngày giờ.
4. `js/components/layout.js`: Render Header (kèm badge số lượng Giỏ Hàng) và Footer nhất quán cho mọi trang.

## Bước 4: Triển khai các trang HTML & JS tương ứng
1. `index.html` + `js/pages/home.js`:
   - Form tìm kiếm chuyến bay (vé khứ hồi / một chiều, điểm đi, điểm đến, ngày đi/về) -> click **Tìm Kiếm** chuyển sang `flights.html`.
   - 8 tour du lịch nổi bật (thumbnail `600x400`, hãng du lịch, số ngày/đêm, giá tour) -> click dẫn đến `tours.html`.
   - Dải logo các hãng hàng không -> click logo hãng nào dẫn đến `flights.html?airline=<id>`.
2. `flights.html` + `js/pages/flights.js`:
   - Bộ lọc bên trái: giá tăng/giảm dần, vé khứ hồi, vé một chiều, bay thẳng, nhiều thành phố, các hãng hàng không, thời gian cất cánh (giờ), hạng dịch vụ (phổ thông, thương gia).
   - Danh sách bên phải: hiển thị chuyến bay, ngày cất cánh, thời gian bay, giá tiền, dịch vụ -> click dẫn đến `flight-detail.html?id=<id>`.
3. `flight-detail.html` + `js/pages/flight-detail.js`:
   - Hiển thị điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay (Boeing, Airbus...).
   - Chọn hạng vé **Hạng Phổ Thông** / **Hạng Thương Gia**.
   - Click chọn chuyến bay -> lưu vào Giỏ Hàng (`vna_cart`) và cập nhật badge.
4. `tours.html` + `js/pages/tours.js`:
   - Bộ lọc bên trái: giá tăng/giảm dần, các hãng hàng không, thời gian cất cánh (giờ).
   - Danh sách bên phải: tour du lịch, hãng bay, ngày cất cánh, thời gian bay, giá tiền, dịch vụ -> click dẫn đến `tour-detail.html?id=<id>`.
5. `tour-detail.html` + `js/pages/tour-detail.js`:
   - Điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay, lịch trình chuyến đi.
   - Click chọn tour -> lưu vào Giỏ Hàng (`vna_cart`) và cập nhật badge.
6. `cart.html` + `js/pages/cart.js`:
   - Xem, chỉnh số lượng, xóa chuyến bay / tour trong Giỏ Hàng và xác nhận đặt chỗ giả lập.

## Bước 5: Kiểm thử (Verification)
Sau khi viết code xong, bắt buộc kiểm tra:
- Mở website qua static server cục bộ (ví dụ `python -m http.server` hoặc `npx serve`) hoặc kiểm tra bằng trình duyệt:
  - Không có lỗi JavaScript console và không có ảnh/file `404`.
  - Lưu ý: nếu dùng ES modules (`<script type="module">`), cần chạy qua local HTTP server hoặc cân nhắc dùng script thường / IIFE nếu muốn mở trực tiếp bằng `file://`.
- Kiểm tra đủ các luồng:
  - Tìm kiếm ở Trang chủ -> sang `flights.html` đúng bộ lọc.
  - Click logo hãng bay ở Trang chủ -> sang `flights.html` đã lọc đúng hãng.
  - Click tour nổi bật ở Trang chủ -> sang `tours.html`.
  - Lọc chuyến bay và lọc tour theo từng tiêu chí ở sidebar trái.
  - Chọn Hạng Phổ Thông / Thương Gia ở `flight-detail.html` và lưu vào Giỏ Hàng.
  - Xem lịch trình ở `tour-detail.html` và lưu tour vào Giỏ Hàng.
  - Reload trang và xác nhận Giỏ Hàng vẫn giữ nguyên dữ liệu từ `localStorage`.

# AGENTS.md — Vietnam Airlines Travel Website

Tệp quy tắc gốc cho Antigravity khi làm việc trong workspace `vietnam-airlines`.

## 1. Tổng quan dự án
- **Tên website**: Vietnam airlines
- **Lĩnh vực**: Du lịch — Đặt vé máy bay & Tour du lịch trọn gói
- **Công nghệ bắt buộc**: HTML5, CSS3, JavaScript thuần (Vanilla JS, ES6+).
- **Không sử dụng backend**: Toàn bộ dữ liệu dùng mock data tĩnh ở client (`js/data/`), lưu trạng thái tìm kiếm và Giỏ Hàng bằng `localStorage`. Không dùng Node.js server, PHP, Python backend, hay framework/bundler ngoài (không React/Vue/Next/Tailwind CLI) trừ khi người dùng yêu cầu thêm.

## 2. Giao diện & Hệ thống màu sắc
- **Nền chủ đạo**: Tông màu sáng, nền trắng (`#FFFFFF`), nền phụ nhẹ (`#F8FAFC`).
- **Màu chủ đạo (Primary)**: `#006494` (xanh dương đậm hàng không).
- **Màu nhấn & trạng thái**: Xem chi tiết tại [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- **Responsive**: Tương thích tốt trên Desktop, Tablet và Mobile.

## 3. Tài nguyên hiện có
Thư mục `images/` hiện có các logo hãng hàng không:
- `images/logo-vietnamairlines.png`
- `images/logo-vietjet-air-vector.png`
- `images/singaporeairlines.png`

Quy tắc sử dụng ảnh:
- Luôn dùng đường dẫn tương đối (`images/...`) để trang web chạy trực tiếp khi mở file hoặc qua static server.
- Thẻ tour trên Trang chủ và trang Tour bắt buộc dùng thumbnail tỷ lệ `600x400` (`aspect-ratio: 3 / 2`, `object-fit: cover`). Nếu chưa có ảnh tour thật, dùng ảnh placeholder/SVG nội bộ rõ đẹp đúng kích thước `600x400`, không để broken image (`<img>` bị lỗi).

## 4. Cấu trúc thư mục chuẩn của website
Khi triển khai mã nguồn website, tuân thủ cấu trúc sau:
```text
vietnam-airlines/
├── index.html              # Trang chủ
├── flights.html            # Danh sách & bộ lọc chuyến bay
├── flight-detail.html      # Chi tiết chuyến bay & chọn hạng vé
├── tours.html              # Danh sách & bộ lọc tour du lịch
├── tour-detail.html        # Chi tiết tour & lịch trình
├── cart.html               # Trang giỏ hàng (hoặc drawer dùng chung + trang riêng)
├── css/
│   ├── style.css           # Biến CSS, layout chung, header/footer, components
│   └── pages.css           # Style riêng cho từng trang
├── js/
│   ├── data/
│   │   ├── airlines.js     # Danh sách hãng hàng không & logo
│   │   ├── flights.js      # Dữ liệu chuyến bay mẫu
│   │   └── tours.js        # Dữ liệu 8+ tour du lịch mẫu
│   ├── utils/
│   │   ├── storage.js      # Đọc/ghi localStorage (giỏ hàng, bộ lọc tìm kiếm)
│   │   └── format.js       # Định dạng tiền VND, ngày giờ, thời lượng bay
│   ├── components/
│   │   └── layout.js       # Render header, badge giỏ hàng, footer dùng chung
│   └── pages/
│       ├── home.js         # Logic trang chủ
│       ├── flights.js      # Logic lọc & hiển thị chuyến bay
│       ├── flight-detail.js# Logic chọn hạng vé & thêm giỏ hàng
│       ├── tours.js        # Logic lọc & hiển thị tour
│       ├── tour-detail.js  # Logic lịch trình & thêm tour vào giỏ hàng
│       └── cart.js         # Logic trang giỏ hàng
└── images/                 # Hình ảnh & logo hãng bay
```

## 5. Tài liệu tham chiếu bắt buộc
Trước khi viết code hoặc sửa tính năng, đọc các tài liệu đặc tả trong `docs/`:
- [docs/PRD.md](docs/PRD.md): Đặc tả đầy đủ 5 trang chính, luồng điều hướng, bộ lọc và Giỏ Hàng.
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md): Bảng màu, typography, layout, card và responsive.
- [docs/DATA_SCHEMA.md](docs/DATA_SCHEMA.md): Cấu trúc dữ liệu `flights`, `tours`, `airlines` và `localStorage`.

## 6. Quy tắc chất lượng code
- Viết HTML có ngữ nghĩa (`header`, `nav`, `main`, `aside`, `section`, `footer`), đầy đủ `alt` cho ảnh và `label` cho form.
- Tách biệt rõ dữ liệu (`js/data/`), tiện ích (`js/utils/`), và xử lý DOM từng trang (`js/pages/`).
- Không trùng lặp logic render Header/Footer hoặc thao tác Giỏ Hàng; dùng chung module `layout.js` và `storage.js`.
- Chống XSS khi render dữ liệu từ URL query string (sanitize/escape hoặc chỉ dùng để khớp ID/bộ lọc hợp lệ).
- Sau khi tạo hoặc chỉnh sửa website, kiểm tra tất cả liên kết giữa các trang, bộ lọc trái/phải, thêm/xóa Giỏ Hàng và kiểm tra không có lỗi console.

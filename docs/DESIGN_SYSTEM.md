# DESIGN SYSTEM — Vietnam airlines

Tài liệu quy chuẩn giao diện cho website **Vietnam airlines** (HTML/CSS/JS thuần, tông sáng, nền trắng, màu chủ đạo `#006494`).

## 1. Bảng màu (CSS Variables)
Khai báo tập trung trong `:root` của `css/style.css`:

```css
:root {
  --color-primary: #006494;        /* Màu chủ đạo: nút chính, tiêu đề nhấn, active state */
  --color-primary-dark: #004B70;   /* Hover của nút chính */
  --color-primary-light: #E6F2F8;  /* Nền nhẹ cho badge, thẻ đang chọn */
  --color-accent: #D97706;         /* Nhấn hạng Thương Gia, nhãn nổi bật */

  --bg-page: #FFFFFF;              /* Nền trang chính: trắng */
  --bg-surface: #F8FAFC;           /* Nền section phụ / sidebar / footer nhẹ */
  --bg-card: #FFFFFF;              /* Nền card chuyến bay, card tour */

  --text-main: #0F172A;            /* Chữ tiêu đề, nội dung chính */
  --text-muted: #475569;           /* Chữ phụ, mô tả, giờ bay */
  --text-light: #94A3B8;           /* Placeholder, nhãn phụ */

  --border-color: #E2E8F0;         /* Viền card, input, divider */
  --success: #15803D;
  --danger: #DC2626;

  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.08);
  --shadow-md: 0 8px 24px rgba(0, 100, 148, 0.10);
  --container-max: 1200px;
}
```

## 2. Typography
- **Font chữ**: `'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif` (hỗ trợ tốt tiếng Việt có dấu).
- **Tỷ lệ chữ**:
  - `h1`: `clamp(1.75rem, 3vw, 2.5rem)`, `font-weight: 700`
  - `h2`: `1.5rem`, `font-weight: 700`
  - `h3`: `1.125rem`, `font-weight: 600`
  - `body`: `1rem` (`16px`), `line-height: 1.6`
  - Giá tiền: `1.25rem` – `1.5rem`, `font-weight: 700`, màu `--color-primary`.

## 3. Quy chuẩn bố cục & Thành phần UI

### 3.1. Header & Navigation
- Chiều cao: `72px`, nền `#FFFFFF`, viền dưới `1px solid #E2E8F0`, `position: sticky; top: 0; z-index: 100`.
- Trái: Logo Vietnam airlines (`images/logo-vietnamairlines.png` hoặc biểu tượng + text `Vietnam airlines`).
- Giữa/Phải: Link `Trang chủ`, `Chuyến bay`, `Tour du lịch` (link active tô màu `#006494`, gạch chân hoặc pill nhạt).
- Phải cùng: Nút **Giỏ Hàng** kèm badge số lượng tròn màu `#006494` chữ trắng.
- Mobile (`< 768px`): Có nút hamburger mở menu gọn gàng.

### 3.2. Khối Tìm Kiếm Chuyến Bay (Trang chủ)
- Đặt trên nền trắng dạng thẻ nổi (`border-radius: 16px`, `box-shadow: var(--shadow-md)`, viền `1px solid #E2E8F0`), phía trên có Hero Banner nền sáng / xanh nhạt chuyển sắc nhẹ hướng `#006494`.
- Radio/Tab chuyển đổi **Vé khứ hồi** / **Vé một chiều** ở hàng trên cùng.
- Hàng input gồm: `Điểm xuất phát`, `Điểm đến`, `Ngày đi`, `Ngày về` (disable/ẩn khi chọn một chiều), nút `Tìm Kiếm` màu `#006494`.

### 3.3. Lưới 8 Tour Nổi Bật (Trang chủ)
- Grid 4 cột trên desktop (`grid-template-columns: repeat(4, 1fr)`), 2 cột trên tablet, 1 cột trên mobile, `gap: 20px`.
- Ảnh thumbnail cố định tỷ lệ **600x400** (`aspect-ratio: 3 / 2; width: 100%; object-fit: cover;`).
- Thông tin trong thẻ: Tên tour, Hãng du lịch, Số ngày/đêm, Giá tour nổi bật màu `#006494`.
- Hiệu ứng hover: Nhấc nhẹ `translateY(-4px)` và tăng bóng đổ.

### 3.4. Dải Logo Hãng Hàng Không (Trang chủ)
- Hiển thị logo trong các card nền trắng sạch sẽ, căn giữa, chiều cao logo đồng nhất (`height: 48px` – `56px`, `object-fit: contain`), viền `#E2E8F0`, hover đổi viền sang `#006494` + `cursor: pointer`.
- Hỗ trợ click toàn bộ card để chuyển sang `flights.html?airline=<id>`.

### 3.5. Layout 2 Cột (`flights.html` & `tours.html`)
- Desktop (`>= 992px`): `grid-template-columns: 280px 1fr; gap: 24px; align-items: start;`.
- **Sidebar trái**: Nền `#FFFFFF` hoặc `#F8FAFC`, `border: 1px solid #E2E8F0`, `border-radius: 12px`, `padding: 20px`, chia rõ từng nhóm bộ lọc bằng đường kẻ ngang mảnh.
- **Mobile/Tablet (`< 992px`)**: Nút `"Bộ lọc"` ở đầu danh sách để mở/đóng sidebar lọc.

### 3.6. Thẻ Chọn Hạng Vé (`flight-detail.html`)
- Hai thẻ **Hạng Phổ Thông** và **Hạng Thương Gia** xếp 2 cột (`grid-template-columns: repeat(2, 1fr)` trên desktop, 1 cột trên mobile).
- Mỗi thẻ gồm:
  - Tên hạng vé + badge đặc trưng (Phổ thông / Thương gia).
  - Giá vé lớn, đậm.
  - Danh sách quyền lợi có icon check/info (Hành lý xách tay, Hành lý ký gửi, Suất ăn, Đổi vé, Phòng chờ).
  - Nút/trạng thái chọn rõ ràng (active: `border: 2px solid #006494; background: #E6F2F8`).

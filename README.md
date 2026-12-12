# Bộ tài liệu `.MD` cho Antigravity — Website Vietnam airlines

Thư mục này chứa bộ file Markdown chuẩn để hướng dẫn **Antigravity** thiết kế, lập trình và kiểm thử website du lịch **Vietnam airlines** (HTML, CSS, JavaScript thuần, không backend).

## Danh sách các file `.MD` đã tạo

1. **[AGENTS.md](AGENTS.md)** *(Tệp quy tắc gốc của Antigravity)*
   - Antigravity sẽ tự động đọc tệp này mỗi khi mở workspace.
   - Quy định công nghệ (HTML/CSS/JS thuần, không backend), tông màu trắng & `#006494`, cấu trúc thư mục và quy tắc chất lượng code.
2. **[.agents/skills/build-travel-website/SKILL.md](.agents/skills/build-travel-website/SKILL.md)** *(Skill chuyên biệt của Antigravity)*
   - Cung cấp quy trình từng bước để Antigravity triển khai đầy đủ các trang và tự kiểm thử khi bạn yêu cầu dựng website.
3. **[docs/PRD.md](docs/PRD.md)** *(Đặc tả tính năng chi tiết)*
   - Mô tả đầy đủ 5 trang chính (`Trang chủ`, `Chuyến bay`, `Chi tiết chuyến bay`, `Tour`, `Chi tiết Tour`) cùng `Giỏ Hàng` và toàn bộ bộ lọc trái/phải.
4. **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)** *(Quy chuẩn giao diện)*
   - Bảng màu (`#FFFFFF`, `#006494`), font chữ, kích thước thumbnail tour `600x400`, layout 2 cột, thẻ chọn Hạng Phổ Thông / Thương Gia và responsive.
5. **[docs/DATA_SCHEMA.md](docs/DATA_SCHEMA.md)** *(Cấu trúc dữ liệu mẫu & localStorage)*
   - Khai báo schema cho `airlines`, `flights`, `tours` và cấu trúc `vna_cart`, `vna_search` trong `localStorage` (liên kết sẵn 3 logo trong `images/`).

## Cách sử dụng với Antigravity

Khi bạn muốn Antigravity bắt đầu tạo toàn bộ website, chỉ cần gửi một câu lệnh như:

> *"Hãy dùng skill `build-travel-website` và đọc `AGENTS.md` cùng các tài liệu trong `docs/` để xây dựng hoàn chỉnh website Vietnam airlines."*

> **Lưu ý về ảnh tham khảo Hạng Phổ Thông / Thương Gia**: Trong yêu cầu ban đầu có nhắc `(giống trong hình)`, nếu bạn có ảnh mẫu bố cục chọn hạng vé, hãy lưu vào thư mục `images/` hoặc đính kèm trực tiếp cho Antigravity khi yêu cầu dựng code.

# PRD — Đặc tả sản phẩm website Vietnam airlines

## 1. Mục tiêu & Phạm vi
Xây dựng website du lịch **Vietnam airlines** bằng **HTML, CSS, JavaScript thuần** (không có backend), cho phép người dùng tìm kiếm chuyến bay, lọc chuyến bay và tour du lịch, xem chi tiết phương tiện/lịch trình, chọn hạng vé và lưu vé máy bay hoặc tour vào **Giỏ Hàng** (`localStorage`).

## 2. Thanh điều hướng & Giỏ Hàng dùng chung (Global Header & Footer)
- **Header** (nền trắng, viền dưới mảnh, cố định hoặc dính trên cùng):
  - Logo & tên thương hiệu **Vietnam airlines** (`#006494`) dẫn về `index.html`.
  - Menu chính:
    - `Trang chủ` (`index.html`)
    - `Chuyến bay` (`flights.html`)
    - `Tour du lịch` (`tours.html`)
  - Nút **Giỏ Hàng** kèm badge đếm tổng số vé/tour đã lưu (cập nhật realtime từ `localStorage`), click mở `cart.html` (hoặc drawer xem nhanh + nút tới `cart.html`).
- **Footer**: Thông tin thương hiệu Vietnam airlines, liên kết nhanh các trang, thông tin hỗ trợ khách hàng.

---

## 3. Chi tiết từng trang & Luồng người dùng

### 3.1. Trang chủ (`index.html`)
1. **Khu vực Tìm kiếm chuyến bay (Hero Search)**:
   - Chọn loại vé: **Vé khứ hồi** / **Vé một chiều**.
   - **Điểm xuất phát** (dropdown/input gợi ý sân bay, ví dụ: Hà Nội (HAN), TP.HCM (SGN), Đà Nẵng (DAD), Phú Quốc (PQC)...).
   - **Điểm đến** (dropdown/input gợi ý: TP.HCM (SGN), Hà Nội (HAN), Đà Nẵng (DAD), Singapore (SIN), Bangkok (BKK), Tokyo (NRT)...).
   - **Chọn ngày**: Ngày đi (bắt buộc) và Ngày về (hiển thị/bắt buộc khi chọn *Vé khứ hồi*, ẩn hoặc vô hiệu hóa khi chọn *Vé một chiều*).
   - Nút **Tìm Kiếm**: Lưu thông tin tìm kiếm và chuyển hướng sang trang `flights.html` kèm query params (ví dụ: `flights.html?tripType=round-trip&from=HAN&to=SGN&departDate=...&returnDate=...`).

2. **Phần Tour du lịch nổi bật**:
   - Hiển thị đúng **8 tour du lịch nổi bật** dạng lưới (4 cột trên desktop, 2 cột trên tablet, 1 cột trên mobile).
   - Mỗi thẻ tour hiển thị:
     - Hình thumbnail kích thước chuẩn **600x400** (tỷ lệ `3:2`).
     - Tên tour.
     - **Hãng du lịch** (hoặc hãng đồng hành/tổ chức tour).
     - **Số ngày/đêm** (ví dụ: `3 Ngày 2 Đêm`, `4 Ngày 3 Đêm`).
     - **Giá tour** (định dạng tiền tệ rõ ràng, ví dụ `4.590.000 ₫`).
   - Hành vi click: Click vào thẻ tour dẫn đến trang **Tour** (`tours.html`, có thể kèm `?tour=<id>` hoặc cuộn/làm nổi bật tour tương ứng để người dùng tiếp tục lọc hoặc xem chi tiết).

3. **Phần Hãng hàng không**:
   - Hiển thị logo các hãng bay:
     - **Vietnam Airlines** (`images/logo-vietnamairlines.png`)
     - **VietJet Air** (`images/logo-vietjet-air-vector.png`)
     - **Singapore Airlines** (`images/singaporeairlines.png`)
     - (Có thể bổ sung thêm hãng khác nếu cung cấp ảnh logo sau này, giữ layout đồng đều).
   - Hành vi click: Click vào logo hãng nào sẽ dẫn đến trang **Chuyến Bay** (`flights.html?airline=<airline_code>`) và tự động tick sẵn bộ lọc hãng bay đó.

---

### 3.2. Trang Chuyến bay (`flights.html`)
Bố cục 2 cột: **Sidebar bộ lọc bên trái** + **Danh sách chuyến bay bên phải**.

- **Bên trái — Bộ lọc (Sidebar Filter)**:
  1. **Sắp xếp giá vé**: Tăng dần / Giảm dần.
  2. **Loại vé**: Vé khứ hồi / Vé một chiều.
  3. **Chặng bay**: Bay thẳng / Nhiều thành phố (nối chuyến).
  4. **Các hãng hàng không**: Checkbox chọn một hoặc nhiều hãng (Vietnam Airlines, VietJet Air, Singapore Airlines...).
  5. **Thời gian cất cánh (giờ)**: Chọn khung giờ cất cánh (ví dụ: `00:00 - 06:00`, `06:00 - 12:00`, `12:00 - 18:00`, `18:00 - 24:00` hoặc thanh lọc theo giờ).
  6. **Hạng dịch vụ**: Phổ thông / Thương gia.
  7. Nút **Xóa bộ lọc** để đặt lại mặc định.

- **Bên phải — Danh sách chuyến bay**:
  - Thanh tóm tắt kết quả tìm kiếm hiện tại (số lượng chuyến bay phù hợp).
  - Mỗi thẻ chuyến bay hiển thị:
    - Logo & tên **hãng bay**.
    - **Ngày cất cánh**, giờ đi -> giờ đến, điểm đi -> điểm đến.
    - **Thời gian bay** (ví dụ: `2 giờ 10 phút`), số điểm dừng (Bay thẳng / Nhiều thành phố).
    - **Giá tiền** (tính theo hạng dịch vụ đang lọc, mặc định hiển thị giá từ Hạng Phổ Thông).
    - **Dịch vụ** đi kèm (hành lý xách tay/ký gửi, suất ăn, đổi lịch...).
  - Hành vi click: Click chọn chuyến bay sẽ dẫn đến trang **Chi tiết chuyến bay** (`flight-detail.html?id=<flight_id>`).

---

### 3.3. Trang Chi tiết chuyến bay (`flight-detail.html`)
1. **Thông tin chi tiết chuyến bay**:
   - **Điểm đi**, **Điểm đến** (tên thành phố + mã sân bay).
   - **Ngày cất cánh**, giờ khởi hành, giờ hạ cánh, **Thời gian bay**.
   - **Hãng bay** (logo + tên hãng + số hiệu chuyến bay, ví dụ `VN245`).
   - **Loại máy bay** (ví dụ: `Boeing 787-9 Dreamliner`, `Airbus A350-900`, `Airbus A321neo`, `Boeing 777-300ER`).
2. **Chọn giá vé theo hạng (Fare Class Selection)**:
   - Hiển thị 2 thẻ so sánh trực quan đặt cạnh nhau để người dùng chọn:
     - **Hạng Phổ Thông (Economy)**: Giá cơ bản, hành lý xách tay (7–12 kg), hành lý ký gửi (0–23 kg tùy hãng), đổi/hoàn vé có phí, chọn chỗ tiêu chuẩn.
     - **Hạng Thương Gia (Business)**: Giá cao hơn, ưu tiên làm thủ tục & lên máy bay, phòng chờ thương gia, hành lý ký gửi rộng rãi (32–40 kg), ghế ngả/giường nằm, suất ăn cao cấp, linh hoạt đổi vé.
   - Đánh dấu trực quan thẻ đang được chọn (viền `#006494`, nền nhạt `#E6F2F8`, badge "Đang chọn").
3. **Lưu vào Giỏ Hàng**:
   - Nút **Chọn chuyến bay / Thêm vào giỏ hàng**.
   - Khi click: Lưu thông tin chuyến bay + hạng vé đã chọn + đơn giá vào `localStorage`, cập nhật số lượng trên icon Giỏ Hàng và hiển thị thông báo kèm nút "Xem giỏ hàng" hoặc "Tiếp tục chọn".

---

### 3.4. Trang Tour (`tours.html`)
Bố cục 2 cột: **Sidebar bộ lọc bên trái** + **Danh sách tour bên phải**.

- **Bên trái — Bộ lọc (Sidebar Filter)**:
  1. **Sắp xếp giá vé/tour**: Tăng dần / Giảm dần.
  2. **Các hãng hàng không**: Vietnam Airlines, VietJet Air, Singapore Airlines...
  3. **Thời gian cất cánh (giờ)**: Khung giờ cất cánh (`00:00 - 06:00`, `06:00 - 12:00`, `12:00 - 18:00`, `18:00 - 24:00`).
  4. Nút **Xóa bộ lọc**.

- **Bên phải — Danh sách tour du lịch**:
  - Mỗi thẻ tour hiển thị:
    - Hình thumbnail `600x400`, tên tour, số ngày/đêm, hãng du lịch.
    - **Hãng bay** (logo + tên hãng).
    - **Ngày cất cánh** & giờ khởi hành.
    - **Thời gian bay**.
    - **Giá tiền**.
    - **Dịch vụ** bao gồm (vé máy bay khứ hồi, khách sạn 4-5*, xe đưa đón, hướng dẫn viên, bữa ăn...).
  - Hành vi click: Click chọn tour sẽ dẫn đến trang **Chi tiết Tour** (`tour-detail.html?id=<tour_id>`).

---

### 3.5. Trang Chi tiết Tour (`tour-detail.html`)
1. **Thông tin tổng quan & Chuyến bay đi kèm**:
   - Hình ảnh tour nổi bật (`600x400` hoặc banner tỷ lệ 3:2), tên tour, hãng du lịch, số ngày/đêm, giá tour.
   - **Điểm đi**, **Điểm đến**.
   - **Thời gian bay**, ngày & giờ cất cánh.
   - **Hãng bay** (logo + tên hãng).
   - **Loại máy bay** (Boeing, Airbus...).
   - Danh sách dịch vụ bao gồm & không bao gồm.
2. **Lịch trình chuyến đi (Itinerary)**:
   - Hiển thị chi tiết theo từng ngày (`Ngày 1`, `Ngày 2`, `Ngày 3`...), có thể mở rộng/thu gọn (accordion) hoặc timeline rõ ràng.
3. **Lưu vào Giỏ Hàng**:
   - Chọn số lượng khách / ngày khởi hành (nếu có).
   - Nút **Chọn tour / Lưu vào giỏ hàng**: Lưu tour vào `localStorage`, cập nhật badge Giỏ Hàng và thông báo thành công.

---

### 3.6. Giỏ Hàng (`cart.html`)
- Hiển thị danh sách cả **Chuyến bay** (kèm hạng vé Phổ thông/Thương gia) và **Tour du lịch** đã chọn.
- Cho phép tăng/giảm số lượng hành khách, xóa từng mục, hoặc xóa toàn bộ giỏ hàng.
- Tính tổng tiền tạm tính tự động.
- Nút **Đặt chỗ / Xác nhận đơn hàng** hiển thị modal xác nhận giả lập ở client (không gọi backend).

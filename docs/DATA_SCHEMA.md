# DATA SCHEMA — Vietnam airlines

Tài liệu mô tả cấu trúc dữ liệu mẫu tĩnh (`js/data/`) và dữ liệu lưu trữ trình duyệt (`localStorage`).

## 1. Danh sách Hãng hàng không (`js/data/airlines.js`)
Mỗi hãng bay sử dụng đúng đường dẫn ảnh trong `images/`:

```javascript
export const AIRLINES = [
  {
    id: "vietnam-airlines",
    code: "VN",
    name: "Vietnam Airlines",
    logo: "images/logo-vietnamairlines.png",
    description: "Hãng hàng không Quốc gia Việt Nam"
  },
  {
    id: "vietjet-air",
    code: "VJ",
    name: "VietJet Air",
    logo: "images/logo-vietjet-air-vector.png",
    description: "Hãng hàng không thế hệ mới"
  },
  {
    id: "singapore-airlines",
    code: "SQ",
    name: "Singapore Airlines",
    logo: "images/singaporeairlines.png",
    description: "Hãng hàng không quốc tế 5 sao"
  }
];
```

> Lưu ý: Nếu sau này thêm logo hãng khác vào `images/`, chỉ cần bổ sung phần tử mới vào `AIRLINES`.

## 2. Danh sách Chuyến bay (`js/data/flights.js`)
Cần ít nhất **10–12 chuyến bay** đa dạng giữa các hãng, điểm đi/đến, ngày giờ cất cánh (đủ 4 khung giờ sáng sớm, sáng, chiều, tối), bay thẳng / nhiều thành phố, vé một chiều / khứ hồi, và có đầy đủ cả giá **Hạng Phổ Thông** lẫn **Hạng Thương Gia**.

```javascript
{
  id: "FL001",
  flightNumber: "VN245",
  airlineId: "vietnam-airlines",
  airlineName: "Vietnam Airlines",
  fromCode: "HAN",
  fromCity: "Hà Nội",
  toCode: "SGN",
  toCity: "TP. Hồ Chí Minh",
  departDate: "2026-12-15",       // YYYY-MM-DD
  departTime: "08:30",            // HH:mm (dùng để lọc khung giờ cất cánh)
  arriveTime: "10:40",
  durationMinutes: 130,           // 2 giờ 10 phút
  durationText: "2g 10p",
  tripTypes: ["one-way", "round-trip"], // Hỗ trợ lọc vé một chiều / khứ hồi
  routeType: "direct",            // "direct" (Bay thẳng) | "multi-city" (Nhiều thành phố)
  stopsText: "Bay thẳng",         // hoặc "1 điểm dừng (Đà Nẵng)"
  aircraft: "Boeing 787-9 Dreamliner", // Boeing / Airbus...
  services: ["Hành lý 23kg", "Suất ăn nóng", "Giải trí trên bay"],
  fares: {
    economy: {
      label: "Hạng Phổ Thông",
      price: 1850000,
      benefits: [
        "12 kg hành lý xách tay",
        "23 kg hành lý ký gửi",
        "Suất ăn & đồ uống tiêu chuẩn",
        "Đổi vé có phụ phí"
      ]
    },
    business: {
      label: "Hạng Thương Gia",
      price: 4650000,
      benefits: [
        "18 kg hành lý xách tay",
        "40 kg hành lý ký gửi",
        "Ưu tiên làm thủ tục & phòng chờ Bông Sen",
        "Ghế ngả phẳng & thực đơn cao cấp",
        "Miễn phí đổi chuyến linh hoạt"
      ]
    }
  }
}
```

## 3. Danh sách Tour du lịch (`js/data/tours.js`)
Cần tối thiểu **8 tour du lịch** (để hiển thị đủ 8 tour nổi bật ở Trang chủ và lọc trên Trang Tour).

```javascript
{
  id: "TOUR01",
  title: "Khám phá Đảo Ngọc Phú Quốc",
  featured: true,                 // 8 tour featured hiển thị ở Trang chủ
  thumbnail: "images/tours/phu-quoc.svg", // hoặc ảnh 600x400 hợp lệ
  travelAgency: "Vietnam Airlines Holidays",
  airlineId: "vietnam-airlines",
  airlineName: "Vietnam Airlines",
  aircraft: "Airbus A321neo",
  fromCode: "HAN",
  fromCity: "Hà Nội",
  toCode: "PQC",
  toCity: "Phú Quốc",
  departDate: "2026-12-20",
  departTime: "07:45",
  flightDuration: "2g 15p",
  durationDaysNights: "4 Ngày 3 Đêm",
  price: 6890000,
  services: [
    "Vé máy bay khứ hồi Vietnam Airlines",
    "Khách sạn 4 sao gần biển",
    "Xe đưa đón sân bay & tham quan",
    "Ăn sáng buffet + 3 bữa chính",
    "Hướng dẫn viên suốt tuyến"
  ],
  itinerary: [
    {
      day: "Ngày 1",
      title: "Hà Nội – Phú Quốc – Sunset Town",
      details: "Đón khách tại sân bay Nội Bài, bay thẳng đến Phú Quốc, nhận phòng và ngắm hoàng hôn tại Thị trấn Hoàng Hôn."
    },
    {
      day: "Ngày 2",
      title: "Tour 4 Đảo & Cáp treo Hòn Thơm",
      details: "Trải nghiệm cáp treo vượt biển, lặn ngắm san hô và dùng bữa trưa hải sản."
    },
    {
      day: "Ngày 3",
      title: "VinWonders / Grand World Phú Quốc",
      details: "Tự do vui chơi công viên chủ đề và tham quan thành phố không ngủ Grand World."
    },
    {
      day: "Ngày 4",
      title: "Mua sắm đặc sản – Bay về Hà Nội",
      details: "Tham quan cơ sở nước mắm, tiêu Phú Quốc trước khi ra sân bay làm thủ tục về Hà Nội."
    }
  ]
}
```

## 4. Cấu trúc `localStorage` (`js/utils/storage.js`)

### 4.1. Key `vna_cart` (Giỏ hàng)
Mảng JSON chứa cả vé máy bay và tour du lịch:

```javascript
[
  {
    cartItemId: "flight_FL001_business",
    type: "flight",               // "flight" | "tour"
    itemId: "FL001",
    title: "Hà Nội (HAN) → TP. Hồ Chí Minh (SGN)",
    subtitle: "Vietnam Airlines • VN245 • Hạng Thương Gia",
    departDate: "2026-12-15",
    departTime: "08:30",
    fareClass: "business",        // "economy" | "business" (với flight)
    unitPrice: 4650000,
    quantity: 1
  },
  {
    cartItemId: "tour_TOUR01",
    type: "tour",
    itemId: "TOUR01",
    title: "Khám phá Đảo Ngọc Phú Quốc",
    subtitle: "Vietnam Airlines Holidays • 4 Ngày 3 Đêm • Vietnam Airlines",
    departDate: "2026-12-20",
    departTime: "07:45",
    unitPrice: 6890000,
    quantity: 2
  }
]
```

### 4.2. Key `vna_search` (Lưu trạng thái tìm kiếm từ Trang chủ)
```javascript
{
  tripType: "round-trip",         // "round-trip" | "one-way"
  from: "HAN",
  to: "SGN",
  departDate: "2026-12-15",
  returnDate: "2026-12-20"
}
```

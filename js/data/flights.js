(function (VNA) {
  VNA.FLIGHTS = [
    {
      id: "FL001",
      flightNumber: "VN245",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "SGN",
      toCity: "TP. Hồ Chí Minh",
      departDate: "2026-12-15",
      departTime: "08:30",
      arriveTime: "10:40",
      durationMinutes: 130,
      durationText: "2g 10p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Boeing 787-9 Dreamliner",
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
    },
    {
      id: "FL002",
      flightNumber: "VJ127",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "SGN",
      toCity: "TP. Hồ Chí Minh",
      departDate: "2026-12-15",
      departTime: "05:30",
      arriveTime: "07:40",
      durationMinutes: 130,
      durationText: "2g 10p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A321neo",
      services: ["Hành lý xách tay 7kg", "Chọn chỗ trước", "Đặt suất ăn nóng"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 1190000,
          benefits: [
            "7 kg hành lý xách tay",
            "Mua thêm hành lý ký gửi linh hoạt",
            "Hỗ trợ làm thủ tục trực tuyến",
            "Đổi chuyến có phụ phí"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 3490000,
          benefits: [
            "14 kg hành lý xách tay",
            "40 kg hành lý ký gửi",
            "Ưu tiên quầy thủ tục & phòng chờ sang trọng",
            "Suất ăn nóng miễn phí & ghế rộng",
            "Miễn phí đổi giờ bay"
          ]
        }
      }
    },
    {
      id: "FL003",
      flightNumber: "VN155",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "DAD",
      toCity: "Đà Nẵng",
      departDate: "2026-12-16",
      departTime: "13:15",
      arriveTime: "14:35",
      durationMinutes: 80,
      durationText: "1g 20p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A350-900",
      services: ["Hành lý 23kg", "Đồ uống & bánh nhẹ", "Chọn ghế miễn phí"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 1320000,
          benefits: [
            "12 kg hành lý xách tay",
            "23 kg hành lý ký gửi",
            "Đồ uống & bánh nhẹ miễn phí",
            "Đổi vé có phụ phí"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 3250000,
          benefits: [
            "18 kg hành lý xách tay",
            "32 kg hành lý ký gửi",
            "Phòng chờ Thương Gia",
            "Ghế khoang riêng rộng rãi",
            "Hoàn/đổi vé linh hoạt"
          ]
        }
      }
    },
    {
      id: "FL004",
      flightNumber: "VJ519",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "PQC",
      toCity: "Phú Quốc",
      departDate: "2026-12-17",
      departTime: "15:45",
      arriveTime: "16:50",
      durationMinutes: 65,
      durationText: "1g 05p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A321",
      services: ["Hành lý xách tay 7kg", "Check-in online"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 980000,
          benefits: [
            "7 kg hành lý xách tay",
            "Lên máy bay tiêu chuẩn",
            "Tùy chọn mua thêm ký gửi"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 2690000,
          benefits: [
            "14 kg hành lý xách tay",
            "30 kg hành lý ký gửi",
            "Ưu tiên lên máy bay",
            "Suất ăn & nước uống miễn phí"
          ]
        }
      }
    },
    {
      id: "FL005",
      flightNumber: "SQ175",
      airlineId: "singapore-airlines",
      airlineName: "Singapore Airlines",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "SIN",
      toCity: "Singapore",
      departDate: "2026-12-18",
      departTime: "12:35",
      arriveTime: "17:05",
      durationMinutes: 210,
      durationText: "3g 30p",
      tripTypes: ["round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Boeing 787-10 Dreamliner",
      services: ["Hành lý 30kg", "Suất ăn 5 sao", "Wifi KrisWorld"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 4250000,
          benefits: [
            "7 kg hành lý xách tay",
            "30 kg hành lý ký gửi",
            "Suất ăn quốc tế & đồ uống",
            "Màn hình giải trí KrisWorld"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 12900000,
          benefits: [
            "2 kiện x 7 kg xách tay",
            "40 kg hành lý ký gửi",
            "Phòng chờ SilverKris Lounge",
            "Ghế giường nằm phẳng 180 độ",
            "Thực đơn Book the Cook cao cấp"
          ]
        }
      }
    },
    {
      id: "FL006",
      flightNumber: "SQ185",
      airlineId: "singapore-airlines",
      airlineName: "Singapore Airlines",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "SIN",
      toCity: "Singapore",
      departDate: "2026-12-19",
      departTime: "19:40",
      arriveTime: "22:45",
      durationMinutes: 125,
      durationText: "2g 05p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A350-900",
      services: ["Hành lý 30kg", "Suất ăn tối 5 sao", "Giải trí cá nhân"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 3890000,
          benefits: [
            "7 kg hành lý xách tay",
            "30 kg hành lý ký gửi",
            "Suất ăn tối tiêu chuẩn 5 sao",
            "Wifi miễn phí cho thành viên KrisFlyer"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 11400000,
          benefits: [
            "2 kiện x 7 kg xách tay",
            "40 kg hành lý ký gửi",
            "Ưu tiên hành lý & SilverKris Lounge",
            "Ghế hạng thương gia rộng rãi",
            "Hoàn/đổi vé miễn phí"
          ]
        }
      }
    },
    {
      id: "FL007",
      flightNumber: "VN300",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "NRT",
      toCity: "Tokyo",
      departDate: "2026-12-20",
      departTime: "00:15",
      arriveTime: "08:00",
      durationMinutes: 345,
      durationText: "5g 45p",
      tripTypes: ["round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Boeing 787-9 Dreamliner",
      services: ["2 kiện 23kg", "2 bữa ăn Nhật-Việt", "Chăn gối cá nhân"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 9450000,
          benefits: [
            "12 kg hành lý xách tay",
            "2 kiện x 23 kg ký gửi",
            "2 bữa ăn nóng & đồ uống",
            "Màn hình giải trí riêng"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 26800000,
          benefits: [
            "18 kg hành lý xách tay",
            "2 kiện x 32 kg ký gửi",
            "Ghế giường nằm 180° khoang riêng",
            "Phòng chờ Bông Sen & bộ tiện nghi",
            "Đổi/hoàn vé miễn phí"
          ]
        }
      }
    },
    {
      id: "FL008",
      flightNumber: "SQ638",
      airlineId: "singapore-airlines",
      airlineName: "Singapore Airlines",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "NRT",
      toCity: "Tokyo",
      departDate: "2026-12-21",
      departTime: "10:15",
      arriveTime: "21:30",
      durationMinutes: 555,
      durationText: "9g 15p",
      tripTypes: ["round-trip"],
      routeType: "multi-city",
      stopsText: "Nhiều thành phố (Quá cảnh Singapore)",
      aircraft: "Airbus A350-900 / Boeing 777-300ER",
      services: ["Hành lý 35kg", "Chuyển tiếp Changi", "Suất ăn 5 sao"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 11200000,
          benefits: [
            "7 kg hành lý xách tay",
            "35 kg hành lý ký gửi thẳng chặng",
            "Suất ăn trên cả 2 chặng bay",
            "Phiếu ưu đãi mua sắm tại Changi"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 31500000,
          benefits: [
            "2 kiện xách tay + 50 kg ký gửi",
            "Phòng chờ SilverKris tại Changi",
            "Ghế giường nằm đường dài",
            "Hỗ trợ nối chuyến VIP"
          ]
        }
      }
    },
    {
      id: "FL009",
      flightNumber: "VN287",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "PQC",
      toCity: "Phú Quốc",
      departDate: "2026-12-22",
      departTime: "18:50",
      arriveTime: "21:05",
      durationMinutes: 135,
      durationText: "2g 15p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "multi-city",
      stopsText: "Nhiều thành phố (Dừng Đà Nẵng)",
      aircraft: "Airbus A321neo",
      services: ["Hành lý 23kg", "Suất ăn nhẹ", "Hỗ trợ nối chuyến"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 2150000,
          benefits: [
            "12 kg hành lý xách tay",
            "23 kg hành lý ký gửi",
            "Suất ăn nhẹ & nước uống",
            "Đổi chuyến có phí"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 4950000,
          benefits: [
            "18 kg hành lý xách tay",
            "40 kg hành lý ký gửi",
            "Phòng chờ Bông Sen tại các sân bay",
            "Đổi vé miễn phí"
          ]
        }
      }
    },
    {
      id: "FL010",
      flightNumber: "VJ402",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "DLI",
      toCity: "Đà Lạt",
      departDate: "2026-12-23",
      departTime: "07:10",
      arriveTime: "09:00",
      durationMinutes: 110,
      durationText: "1g 50p",
      tripTypes: ["one-way"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A320",
      services: ["Hành lý xách tay 7kg", "Check-in nhanh"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 1150000,
          benefits: [
            "7 kg hành lý xách tay",
            "Hỗ trợ chọn ghế trả phí",
            "Thanh toán trực tuyến nhanh"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 2990000,
          benefits: [
            "14 kg hành lý xách tay",
            "30 kg hành lý ký gửi",
            "Ưu tiên làm thủ tục & lên máy bay",
            "Suất ăn nóng miễn phí"
          ]
        }
      }
    },
    {
      id: "FL011",
      flightNumber: "VN1346",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "CXR",
      toCity: "Nha Trang",
      departDate: "2026-12-24",
      departTime: "20:30",
      arriveTime: "21:40",
      durationMinutes: 70,
      durationText: "1g 10p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "direct",
      stopsText: "Bay thẳng",
      aircraft: "Airbus A321",
      services: ["Hành lý 23kg", "Nước uống miễn phí"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 1090000,
          benefits: [
            "12 kg hành lý xách tay",
            "23 kg hành lý ký gửi",
            "Nước uống miễn phí"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 2890000,
          benefits: [
            "18 kg hành lý xách tay",
            "32 kg hành lý ký gửi",
            "Phòng chờ Thương Gia Tân Sơn Nhất",
            "Hoàn/đổi vé linh hoạt"
          ]
        }
      }
    },
    {
      id: "FL012",
      flightNumber: "VJ882",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "DAD",
      toCity: "Đà Nẵng",
      departDate: "2026-12-25",
      departTime: "14:20",
      arriveTime: "15:40",
      durationMinutes: 80,
      durationText: "1g 20p",
      tripTypes: ["one-way", "round-trip"],
      routeType: "multi-city",
      stopsText: "Nhiều thành phố (Qua Nha Trang)",
      aircraft: "Airbus A321neo",
      services: ["Hành lý xách tay 7kg", "Tùy chọn ký gửi 20kg"],
      fares: {
        economy: {
          label: "Hạng Phổ Thông",
          price: 1290000,
          benefits: [
            "7 kg hành lý xách tay",
            "Mua thêm hành lý dễ dàng",
            "Check-in trực tuyến"
          ]
        },
        business: {
          label: "Hạng Thương Gia",
          price: 3150000,
          benefits: [
            "14 kg hành lý xách tay",
            "40 kg hành lý ký gửi",
            "Ưu tiên hành lý & phòng chờ",
            "Suất ăn nóng & đồ uống"
          ]
        }
      }
    }
  ];
})(window.VNA = window.VNA || {});

(function (VNA) {
  VNA.TOURS = [
    {
      id: "TOUR01",
      title: "Khám phá Đảo Ngọc Phú Quốc",
      featured: true,
      thumbnail: "images/tours/phu-quoc.svg",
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
          details: "Đón khách tại sân bay Nội Bài, bay thẳng đến Phú Quốc, nhận phòng khách sạn 4 sao và ngắm hoàng hôn tại Thị trấn Hoàng Hôn."
        },
        {
          day: "Ngày 2",
          title: "Tour 4 Đảo & Cáp treo Hòn Thơm",
          details: "Trải nghiệm cáp treo vượt biển dài nhất thế giới, lặn ngắm san hô và dùng bữa trưa hải sản trên đảo."
        },
        {
          day: "Ngày 3",
          title: "VinWonders & Grand World Phú Quốc",
          details: "Vui chơi công viên chủ đề VinWonders, khám phá thành phố không ngủ Grand World và xem show thực cảnh."
        },
        {
          day: "Ngày 4",
          title: "Mua sắm đặc sản – Bay về Hà Nội",
          details: "Tham quan nhà thùng nước mắm truyền thống, vườn tiêu Phú Quốc trước khi ra sân bay làm thủ tục về Hà Nội."
        }
      ]
    },
    {
      id: "TOUR02",
      title: "Đà Nẵng – Bà Nà Hills – Phố cổ Hội An",
      featured: true,
      thumbnail: "images/tours/da-nang.svg",
      travelAgency: "Saigontourist Travel",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      aircraft: "Airbus A350-900",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "DAD",
      toCity: "Đà Nẵng",
      departDate: "2026-12-22",
      departTime: "08:15",
      flightDuration: "1g 20p",
      durationDaysNights: "3 Ngày 2 Đêm",
      price: 4990000,
      services: [
        "Vé máy bay khứ hồi Vietnam Airlines",
        "Khách sạn 4 sao ven biển Mỹ Khê",
        "Vé cáp treo Bà Nà Hills & Cầu Vàng",
        "Bữa ăn đặc sản Hội An & Đà Nẵng"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "TP.HCM – Đà Nẵng – Bán đảo Sơn Trà – Hội An",
          details: "Bay đến Đà Nẵng, viếng chùa Linh Ứng Sơn Trà và dạo phố đèn lồng Hội An về đêm."
        },
        {
          day: "Ngày 2",
          title: "Khu du lịch Bà Nà Hills – Cầu Vàng",
          details: "Đi cáp treo lên đỉnh Bà Nà, check-in Cầu Vàng, Làng Pháp và thưởng thức buffet trưa."
        },
        {
          day: "Ngày 3",
          title: "Biển Mỹ Khê – Chợ Hàn – Bay về TP.HCM",
          details: "Tự do tắm biển Mỹ Khê, mua sắm đặc sản tại Chợ Hàn và ra sân bay Đà Nẵng về TP.HCM."
        }
      ]
    },
    {
      id: "TOUR03",
      title: "Đà Lạt Ngàn Hoa & Săn Mây Cầu Đất",
      featured: true,
      thumbnail: "images/tours/da-lat.svg",
      travelAgency: "VietJet Holidays",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      aircraft: "Airbus A320",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "DLI",
      toCity: "Đà Lạt",
      departDate: "2026-12-24",
      departTime: "05:45",
      flightDuration: "1g 50p",
      durationDaysNights: "3 Ngày 2 Đêm",
      price: 4290000,
      services: [
        "Vé máy bay khứ hồi VietJet Air",
        "Khách sạn trung tâm Đà Lạt",
        "Xe du lịch đời mới",
        "Vé tham quan các điểm trong lịch trình"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "Hà Nội – Đà Lạt – Quảng trường Lâm Viên",
          details: "Khởi hành sớm đến sân bay Liên Khương, check-in Quảng trường Lâm Viên, Hồ Xuân Hương và chợ đêm Đà Lạt."
        },
        {
          day: "Ngày 2",
          title: "Săn mây Cầu Đất – Đồi Chè – Langbiang",
          details: "Đón bình minh săn mây tại đồi chè Cầu Đất, buổi chiều chinh phục đỉnh Langbiang bằng xe jeep."
        },
        {
          day: "Ngày 3",
          title: "Thiền viện Trúc Lâm – Bay về Hà Nội",
          details: "Tham quan Thiền viện Trúc Lâm, Hồ Tuyền Lâm và thưởng thức đặc sản dâu tây trước giờ bay."
        }
      ]
    },
    {
      id: "TOUR04",
      title: "Sapa – Chinh phục Đỉnh Fansipan 3.143m",
      featured: true,
      thumbnail: "images/tours/sapa.svg",
      travelAgency: "Vietnam Airlines Holidays",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      aircraft: "Boeing 787-9 Dreamliner",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "HAN",
      toCity: "Hà Nội (Sapa)",
      departDate: "2026-12-26",
      departTime: "09:00",
      flightDuration: "2g 10p",
      durationDaysNights: "4 Ngày 3 Đêm",
      price: 6490000,
      services: [
        "Vé máy bay khứ hồi Vietnam Airlines",
        "Xe Limousine Hà Nội – Sapa khứ hồi",
        "Khách sạn 4 sao view thung lũng Mường Hoa",
        "Vé cáp treo Fansipan & ăn đặc sản Tây Bắc"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "TP.HCM – Nội Bài – Di chuyển lên Sapa",
          details: "Bay đến Nội Bài, xe Limousine đón đoàn đi cao tốc lên thị trấn Sapa, nhận phòng và dạo Nhà thờ Đá."
        },
        {
          day: "Ngày 2",
          title: "Đỉnh Fansipan – Bản Cát Cát",
          details: "Đi tàu hỏa leo núi Mường Hoa và cáp treo chinh phục Nóc nhà Đông Dương, chiều thăm bản Cát Cát."
        },
        {
          day: "Ngày 3",
          title: "Đèo Ô Quy Hồ – Cầu Kính Rồng Mây",
          details: "Ngắm cảnh hùng vĩ tại cổng trời Ô Quy Hồ và trải nghiệm Cầu Kính Rồng Mây."
        },
        {
          day: "Ngày 4",
          title: "Sapa – Nội Bài – Bay về TP.HCM",
          details: "Mua sắm quà lưu niệm Tây Bắc, xe đưa đoàn về thẳng sân bay Nội Bài bay về TP.HCM."
        }
      ]
    },
    {
      id: "TOUR05",
      title: "Nha Trang – Vịnh San Hô & VinWonders",
      featured: true,
      thumbnail: "images/tours/nha-trang.svg",
      travelAgency: "VietJet Holidays",
      airlineId: "vietjet-air",
      airlineName: "VietJet Air",
      aircraft: "Airbus A321neo",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "CXR",
      toCity: "Nha Trang",
      departDate: "2026-12-27",
      departTime: "13:40",
      flightDuration: "1g 55p",
      durationDaysNights: "3 Ngày 2 Đêm",
      price: 4590000,
      services: [
        "Vé máy bay khứ hồi VietJet Air",
        "Khách sạn 4 sao đường Trần Phú",
        "Cano tham quan Vịnh Nha Trang",
        "Buffet hải sản & tắm bùn khoáng"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "Hà Nội – Cam Ranh – Tháp Bà Ponagar",
          details: "Bay tới Cam Ranh, tham quan Tháp Bà Ponagar và trải nghiệm tắm bùn khoáng nóng."
        },
        {
          day: "Ngày 2",
          title: "Tour Vịnh Nha Trang – VinWonders",
          details: "Đi cano lặn ngắm san hô tại Hòn Mun, buổi chiều vui chơi công viên giải trí VinWonders Nha Trang."
        },
        {
          day: "Ngày 3",
          title: "Chợ Đầm – Bay về Hà Nội",
          details: "Tham quan Nhà thờ Núi, mua đặc sản yến sào tại Chợ Đầm và ra sân bay Cam Ranh."
        }
      ]
    },
    {
      id: "TOUR06",
      title: "Du thuyền 5 Sao Vịnh Hạ Long – Yên Tử",
      featured: true,
      thumbnail: "images/tours/ha-long.svg",
      travelAgency: "Luxury Cruise Vietnam",
      airlineId: "vietnam-airlines",
      airlineName: "Vietnam Airlines",
      aircraft: "Boeing 787-9 Dreamliner",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "HAN",
      toCity: "Hà Nội (Hạ Long)",
      departDate: "2026-12-28",
      departTime: "07:00",
      flightDuration: "2g 10p",
      durationDaysNights: "3 Ngày 2 Đêm",
      price: 7290000,
      services: [
        "Vé máy bay khứ hồi Vietnam Airlines",
        "1 đêm ngủ du thuyền 5 sao Vịnh Hạ Long",
        "Chèo Kayak Hang Luồn & Hang Sửng Sốt",
        "Các bữa ăn hải sản cao cấp trên tàu"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "TP.HCM – Hà Nội – Lên du thuyền Hạ Long",
          details: "Bay ra Hà Nội, di chuyển tới cảng Tuần Châu, lên du thuyền 5 sao thưởng thức bữa trưa và chèo kayak."
        },
        {
          day: "Ngày 2",
          title: "Hang Sửng Sốt – Đảo Titop – Yên Tử",
          details: "Tập thái cực quyền buổi sáng trên boong tàu, thăm Hang Sửng Sốt và ghé danh thắng Yên Tử."
        },
        {
          day: "Ngày 3",
          title: "Hạ Long – Nội Bài – Bay về TP.HCM",
          details: "Thưởng thức đặc sản chả mực Hạ Long, xe đưa về sân bay Nội Bài đáp chuyến bay về TP.HCM."
        }
      ]
    },
    {
      id: "TOUR07",
      title: "Singapore – Đảo Sentosa & Gardens by the Bay",
      featured: true,
      thumbnail: "images/tours/singapore.svg",
      travelAgency: "Singapore Discovery",
      airlineId: "singapore-airlines",
      airlineName: "Singapore Airlines",
      aircraft: "Airbus A350-900",
      fromCode: "SGN",
      fromCity: "TP. Hồ Chí Minh",
      toCode: "SIN",
      toCity: "Singapore",
      departDate: "2026-12-29",
      departTime: "19:40",
      flightDuration: "2g 05p",
      durationDaysNights: "4 Ngày 3 Đêm",
      price: 12490000,
      services: [
        "Vé máy bay khứ hồi Singapore Airlines 5 sao",
        "Khách sạn 4 sao trung tâm Orchard/Bugis",
        "Vé tham quan Gardens by the Bay & Sentosa",
        "Hướng dẫn viên tiếng Việt & bảo hiểm quốc tế"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "TP.HCM – Changi – Jewel",
          details: "Bay cùng Singapore Airlines đến sân bay Changi, chiêm ngưỡng thác nước Rain Vortex tại Jewel Changi và nhận phòng."
        },
        {
          day: "Ngày 2",
          title: "Công viên Sư tử biển – Gardens by the Bay",
          details: "Check-in Merlion Park, Nhà hát Esplanade và tham quan 2 khu vườn kính Flower Dome, Cloud Forest."
        },
        {
          day: "Ngày 3",
          title: "Đảo Sentosa – Universal Studios",
          details: "Trọn ngày vui chơi tại đảo Sentosa, chụp hình quả cầu Universal Studios và xem nhạc nước Wings of Time."
        },
        {
          day: "Ngày 4",
          title: "Mua sắm Orchard – Bay về TP.HCM",
          details: "Tự do mua sắm tại đại lộ Orchard và Chinatown trước giờ đáp chuyến bay về TP.HCM."
        }
      ]
    },
    {
      id: "TOUR08",
      title: "Tokyo – Núi Phú Sĩ – Làng Cổ Oshino Hakkai",
      featured: true,
      thumbnail: "images/tours/tokyo.svg",
      travelAgency: "Asia Prestige Tours",
      airlineId: "singapore-airlines",
      airlineName: "Singapore Airlines",
      aircraft: "Boeing 777-300ER",
      fromCode: "HAN",
      fromCity: "Hà Nội",
      toCode: "NRT",
      toCity: "Tokyo",
      departDate: "2026-12-30",
      departTime: "10:15",
      flightDuration: "6g 15p",
      durationDaysNights: "5 Ngày 4 Đêm",
      price: 25900000,
      services: [
        "Vé máy bay khứ hồi Singapore Airlines",
        "Khách sạn 4 sao tại Tokyo & khu vực Phú Sĩ",
        "Trải nghiệm tắm Onsen truyền thống & tàu Shinkansen",
        "Visa du lịch Nhật Bản & bảo hiểm toàn cầu"
      ],
      itinerary: [
        {
          day: "Ngày 1",
          title: "Hà Nội – Tokyo (Narita)",
          details: "Khởi hành từ Hà Nội đến sân bay Narita, xe đón đoàn về khách sạn tại trung tâm Tokyo nghỉ ngơi."
        },
        {
          day: "Ngày 2",
          title: "Chùa Asakusa – Tháp Tokyo Skytree – Shibuya",
          details: "Viếng chùa cổ Senso-ji, chụp ảnh Tokyo Skytree và dạo giao lộ sầm uất Shibuya."
        },
        {
          day: "Ngày 3",
          title: "Núi Phú Sĩ – Làng cổ Oshino Hakkai",
          details: "Tham quan trạm 5 Núi Phú Sĩ, dạo làng cổ Oshino Hakkai và trải nghiệm tắm suối khoáng nóng Onsen."
        },
        {
          day: "Ngày 4",
          title: "Trải nghiệm tàu Shinkansen – Ginza",
          details: "Trải nghiệm tàu cao tốc Shinkansen, tham quan hoàng cung và tự do mua sắm tại khu Ginza, Akihabara."
        },
        {
          day: "Ngày 5",
          title: "Tokyo – Bay về Hà Nội",
          details: "Tự do dạo phố buổi sáng, ra sân bay Narita làm thủ tục về Hà Nội."
        }
      ]
    }
  ];
})(window.VNA = window.VNA || {});

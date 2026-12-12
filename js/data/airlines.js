(function (VNA) {
  VNA.AIRLINES = [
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

  VNA.AIRPORTS = [
    { code: "HAN", city: "Hà Nội", name: "Sân bay Nội Bài (HAN)" },
    { code: "SGN", city: "TP. Hồ Chí Minh", name: "Sân bay Tân Sơn Nhất (SGN)" },
    { code: "DAD", city: "Đà Nẵng", name: "Sân bay Đà Nẵng (DAD)" },
    { code: "PQC", city: "Phú Quốc", name: "Sân bay Phú Quốc (PQC)" },
    { code: "CXR", city: "Nha Trang", name: "Sân bay Cam Ranh (CXR)" },
    { code: "DLI", city: "Đà Lạt", name: "Sân bay Liên Khương (DLI)" },
    { code: "SIN", city: "Singapore", name: "Sân bay Changi (SIN)" },
    { code: "NRT", city: "Tokyo", name: "Sân bay Narita (NRT)" }
  ];
})(window.VNA = window.VNA || {});

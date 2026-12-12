(function (VNA) {
  function getAirlineById(id) {
    return (VNA.AIRLINES || []).find(function (a) {
      return a.id === id;
    }) || null;
  }

  function renderHeader(activePage) {
    var headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    var count = VNA.storage ? VNA.storage.getCartCount() : 0;

    headerEl.className = "site-header";
    headerEl.innerHTML =
      '<div class="container header-inner">' +
        '<a href="index.html" class="brand-logo">' +
          '<img src="images/logo-vietnamairlines.png" alt="Logo Vietnam airlines">' +
          '<span>Vietnam airlines</span>' +
        '</a>' +
        '<nav class="nav-links" id="main-nav" aria-label="Điều hướng chính">' +
          '<a href="index.html" class="nav-link ' + (activePage === "home" ? "active" : "") + '">Trang chủ</a>' +
          '<a href="flights.html" class="nav-link ' + (activePage === "flights" ? "active" : "") + '">Chuyến bay</a>' +
          '<a href="tours.html" class="nav-link ' + (activePage === "tours" ? "active" : "") + '">Tour du lịch</a>' +
        '</nav>' +
        '<div class="header-actions">' +
          '<a href="cart.html" class="cart-btn ' + (activePage === "cart" ? "active" : "") + '" aria-label="Giỏ hàng">' +
            '<span>Giỏ Hàng</span>' +
            '<span class="cart-badge" id="cart-badge-count">' + count + '</span>' +
          '</a>' +
          '<button type="button" class="nav-toggle" id="nav-toggle-btn" aria-expanded="false" aria-controls="main-nav" aria-label="Mở menu">☰</button>' +
        '</div>' +
      '</div>';

    var toggleBtn = document.getElementById("nav-toggle-btn");
    var nav = document.getElementById("main-nav");
    if (toggleBtn && nav) {
      toggleBtn.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
  }

  function renderFooter() {
    var footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.className = "site-footer";
    footerEl.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div class="brand-logo" style="margin-bottom: 10px;">' +
              '<img src="images/logo-vietnamairlines.png" alt="Vietnam airlines">' +
              '<span>Vietnam airlines</span>' +
            '</div>' +
            '<p style="color: var(--text-muted); font-size: 0.92rem; max-width: 380px; margin-bottom: 0;">' +
              'Cổng đặt vé máy bay và tour du lịch trọn gói trực tuyến cùng Vietnam Airlines, VietJet Air và Singapore Airlines.' +
            '</p>' +
          '</div>' +
          '<div>' +
            '<div class="footer-title">Khám phá</div>' +
            '<ul class="footer-list">' +
              '<li><a href="index.html">Trang chủ</a></li>' +
              '<li><a href="flights.html">Tìm chuyến bay</a></li>' +
              '<li><a href="tours.html">Tour du lịch nổi bật</a></li>' +
              '<li><a href="cart.html">Giỏ hàng của bạn</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<div class="footer-title">Hỗ trợ khách hàng</div>' +
            '<ul class="footer-list">' +
              '<li>Hotline: 1900 1100 (24/7)</li>' +
              '<li>Email: hotro@vietnamairlines-travel.vn</li>' +
              '<li>Giờ làm việc: 08:00 - 22:00 hàng ngày</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 Vietnam airlines. Giao diện mẫu HTML/CSS/JS thuần.</span>' +
          '<span>Tông màu chủ đạo #006494</span>' +
        '</div>' +
      '</div>';
  }

  function updateCartBadge() {
    var badge = document.getElementById("cart-badge-count");
    if (badge && VNA.storage) {
      badge.textContent = String(VNA.storage.getCartCount());
    }
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML =
      '<div>' + VNA.format.escapeHtml(message) + '</div>' +
      '<div class="toast-actions">' +
        '<a href="cart.html" class="toast-link">Xem Giỏ Hàng →</a>' +
      '</div>';

    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3500);
  }

  function initLayout(activePage) {
    renderHeader(activePage);
    renderFooter();
    updateCartBadge();
  }

  VNA.layout = {
    initLayout: initLayout,
    updateCartBadge: updateCartBadge,
    showToast: showToast,
    getAirlineById: getAirlineById
  };
})(window.VNA = window.VNA || {});

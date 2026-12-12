(function (VNA) {
  var currentTour = null;

  function renderTourDetail() {
    var root = document.getElementById("tour-detail-root");
    if (!root) return;

    var params = VNA.format.getQueryParams();
    var tourId = params.id || (VNA.TOURS[0] && VNA.TOURS[0].id);
    currentTour = VNA.TOURS.find(function (t) {
      return t.id === tourId;
    });

    if (!currentTour) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>Không tìm thấy tour du lịch</h2>' +
          '<p>Tour bạn chọn không tồn tại hoặc đã ngừng khai thác.</p>' +
          '<a href="tours.html" class="btn btn-primary">Quay lại danh sách tour</a>' +
        '</div>';
      return;
    }

    var airline = VNA.layout.getAirlineById(currentTour.airlineId);
    var logo = airline ? airline.logo : "images/logo-vietnamairlines.png";
    var servicesHtml = currentTour.services.map(function (svc) {
      return '<span class="service-tag">' + VNA.format.escapeHtml(svc) + '</span>';
    }).join("");

    var itineraryHtml = currentTour.itinerary.map(function (item, idx) {
      return (
        '<div class="itinerary-item ' + (idx === 0 ? "" : "") + '">' +
          '<button type="button" class="itinerary-trigger" aria-expanded="true">' +
            '<span><span class="itinerary-day-badge">' + VNA.format.escapeHtml(item.day) + ':</span>' + VNA.format.escapeHtml(item.title) + '</span>' +
            '<span class="itinerary-chevron">▾</span>' +
          '</button>' +
          '<div class="itinerary-content">' + VNA.format.escapeHtml(item.details) + '</div>' +
        '</div>'
      );
    }).join("");

    root.innerHTML =
      '<section class="card tour-detail-hero">' +
        '<img src="' + VNA.format.escapeHtml(currentTour.thumbnail) + '" alt="' + VNA.format.escapeHtml(currentTour.title) + '" width="600" height="400" class="tour-detail-img">' +
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
            '<span class="badge badge-primary">' + VNA.format.escapeHtml(currentTour.durationDaysNights) + '</span>' +
            '<div class="airline-inline">' +
              '<img src="' + VNA.format.escapeHtml(logo) + '" alt="' + VNA.format.escapeHtml(currentTour.airlineName) + '">' +
              '<strong>' + VNA.format.escapeHtml(currentTour.airlineName) + '</strong>' +
            '</div>' +
          '</div>' +
          '<h1 style="font-size:1.65rem;margin-bottom:0;">' + VNA.format.escapeHtml(currentTour.title) + '</h1>' +
          '<div style="color:var(--text-muted);">Hãng du lịch tổ chức: <strong>' + VNA.format.escapeHtml(currentTour.travelAgency) + '</strong></div>' +

          '<div class="info-grid" style="margin-top:4px;">' +
            '<div>' +
              '<div class="info-item-label">Điểm đi</div>' +
              '<div class="info-item-value">' + VNA.format.escapeHtml(currentTour.fromCity + " (" + currentTour.fromCode + ")") + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="info-item-label">Điểm đến</div>' +
              '<div class="info-item-value">' + VNA.format.escapeHtml(currentTour.toCity + " (" + currentTour.toCode + ")") + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="info-item-label">Thời gian bay</div>' +
              '<div class="info-item-value">' + VNA.format.escapeHtml(currentTour.flightDuration) + '</div>' +
              '<div style="font-size:0.82rem;color:var(--text-muted);">' + VNA.format.formatDate(currentTour.departDate) + ' • ' + VNA.format.escapeHtml(currentTour.departTime) + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="info-item-label">Loại máy bay</div>' +
              '<div class="info-item-value">' + VNA.format.escapeHtml(currentTour.aircraft) + '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">' + servicesHtml + '</div>' +
        '</div>' +
      '</section>' +

      '<section style="margin-bottom:24px;">' +
        '<h2 style="margin-bottom:16px;">Lịch trình chuyến đi</h2>' +
        '<div class="itinerary-list">' + itineraryHtml + '</div>' +
      '</section>' +

      '<section class="card detail-action-bar">' +
        '<div>' +
          '<div style="font-size:0.9rem;color:var(--text-muted);">Giá trọn gói / khách</div>' +
          '<div class="price-text">' + VNA.format.formatCurrency(currentTour.price) + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
          '<label for="tour-guest-qty" style="font-weight:600;">Số khách:</label>' +
          '<input type="number" id="tour-guest-qty" class="form-control" value="1" min="1" max="20" style="width:84px;">' +
          '<a href="tours.html" class="btn btn-ghost">← Xem tour khác</a>' +
          '<button type="button" class="btn btn-primary btn-lg" id="add-tour-to-cart-btn">Chọn tour &amp; Lưu vào Giỏ Hàng</button>' +
        '</div>' +
      '</section>';

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll(".itinerary-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".itinerary-item");
        if (!item) return;
        var collapsed = item.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
        var chevron = btn.querySelector(".itinerary-chevron");
        if (chevron) chevron.textContent = collapsed ? "▸" : "▾";
      });
    });

    var addBtn = document.getElementById("add-tour-to-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (!currentTour) return;
        var qtyInput = document.getElementById("tour-guest-qty");
        var qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : "1", 10) || 1);
        VNA.storage.addToCart({
          cartItemId: "tour_" + currentTour.id,
          type: "tour",
          itemId: currentTour.id,
          title: currentTour.title,
          subtitle: currentTour.travelAgency + " • " + currentTour.durationDaysNights + " • " + currentTour.airlineName + " (" + currentTour.aircraft + ")",
          departDate: currentTour.departDate,
          departTime: currentTour.departTime,
          unitPrice: currentTour.price,
          quantity: qty
        });
        VNA.layout.showToast("Đã lưu tour \"" + currentTour.title + "\" (" + qty + " khách) vào Giỏ Hàng!");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("tours");
    renderTourDetail();
  });
})(window.VNA = window.VNA || {});

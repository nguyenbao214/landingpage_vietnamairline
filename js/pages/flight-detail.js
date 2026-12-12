(function (VNA) {
  var currentFlight = null;
  var selectedCabin = "economy";

  function renderFlightDetail() {
    var root = document.getElementById("flight-detail-root");
    if (!root) return;

    var params = VNA.format.getQueryParams();
    var flightId = params.id || (VNA.FLIGHTS[0] && VNA.FLIGHTS[0].id);
    currentFlight = VNA.FLIGHTS.find(function (f) {
      return f.id === flightId;
    });

    if (!currentFlight) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<h2>Không tìm thấy chuyến bay</h2>' +
          '<p>Chuyến bay bạn yêu cầu không tồn tại hoặc đã thay đổi lịch trình.</p>' +
          '<a href="flights.html" class="btn btn-primary">Quay lại danh sách chuyến bay</a>' +
        '</div>';
      return;
    }

    if (params.cabin === "business" || params.cabin === "economy") {
      selectedCabin = params.cabin;
    }

    var airline = VNA.layout.getAirlineById(currentFlight.airlineId);
    var logo = airline ? airline.logo : "images/logo-vietnamairlines.png";

    root.innerHTML =
      '<section class="card detail-summary-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">' +
          '<div class="airline-inline">' +
            '<img src="' + VNA.format.escapeHtml(logo) + '" alt="' + VNA.format.escapeHtml(currentFlight.airlineName) + '">' +
            '<div>' +
              '<h1 style="font-size:1.5rem;margin-bottom:2px;">' +
                VNA.format.escapeHtml(currentFlight.fromCity + " (" + currentFlight.fromCode + ") → " + currentFlight.toCity + " (" + currentFlight.toCode + ")") +
              '</h1>' +
              '<div style="color:var(--text-muted);">' +
                VNA.format.escapeHtml(currentFlight.airlineName + " • Số hiệu " + currentFlight.flightNumber + " • " + currentFlight.stopsText) +
              '</div>' +
            '</div>' +
          '</div>' +
          '<span class="badge badge-primary">Ngày bay: ' + VNA.format.formatDate(currentFlight.departDate) + '</span>' +
        '</div>' +

        '<div class="info-grid">' +
          '<div>' +
            '<div class="info-item-label">Điểm đi</div>' +
            '<div class="info-item-value">' + VNA.format.escapeHtml(currentFlight.fromCity + " (" + currentFlight.fromCode + ")") + '</div>' +
            '<div style="color:var(--text-muted);font-size:0.9rem;">Cất cánh lúc ' + VNA.format.escapeHtml(currentFlight.departTime) + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="info-item-label">Điểm đến</div>' +
            '<div class="info-item-value">' + VNA.format.escapeHtml(currentFlight.toCity + " (" + currentFlight.toCode + ")") + '</div>' +
            '<div style="color:var(--text-muted);font-size:0.9rem;">Hạ cánh lúc ' + VNA.format.escapeHtml(currentFlight.arriveTime) + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="info-item-label">Thời gian bay</div>' +
            '<div class="info-item-value">' + VNA.format.escapeHtml(currentFlight.durationText) + '</div>' +
            '<div style="color:var(--text-muted);font-size:0.9rem;">' + VNA.format.escapeHtml(currentFlight.stopsText) + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="info-item-label">Loại máy bay</div>' +
            '<div class="info-item-value">' + VNA.format.escapeHtml(currentFlight.aircraft) + '</div>' +
            '<div style="color:var(--text-muted);font-size:0.9rem;">Hãng ' + VNA.format.escapeHtml(currentFlight.airlineName) + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section>' +
        '<h2 style="margin-bottom:16px;">Chọn giá vé theo hạng dịch vụ</h2>' +
        '<div class="fare-classes-grid">' +
          renderFareCard("economy", currentFlight.fares.economy, false) +
          renderFareCard("business", currentFlight.fares.business, true) +
        '</div>' +

        '<div class="card detail-action-bar">' +
          '<div>' +
            '<div style="font-size:0.9rem;color:var(--text-muted);">Hạng vé đang chọn: <strong id="selected-fare-label"></strong></div>' +
            '<div class="price-text" id="selected-fare-price"></div>' +
          '</div>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
            '<a href="flights.html" class="btn btn-ghost">← Đổi chuyến bay</a>' +
            '<button type="button" class="btn btn-primary btn-lg" id="add-flight-to-cart-btn">Chọn chuyến bay &amp; Lưu vào Giỏ Hàng</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    syncSelectedFareUI();
    bindFareSelection();
  }

  function renderFareCard(cabinKey, fare, isBusiness) {
    var benefitsHtml = fare.benefits.map(function (b) {
      return '<li>' + VNA.format.escapeHtml(b) + '</li>';
    }).join("");

    return (
      '<div class="fare-card ' + (selectedCabin === cabinKey ? "selected" : "") + '" data-cabin="' + cabinKey + '" tabindex="0" role="button" aria-pressed="' + (selectedCabin === cabinKey ? "true" : "false") + '">' +
        '<div class="fare-card-header">' +
          '<div>' +
            '<span class="badge ' + (isBusiness ? "badge-accent" : "badge-primary") + '">' + (isBusiness ? "Cao cấp" : "Tiêu chuẩn") + '</span>' +
            '<h3 style="margin-top:8px;margin-bottom:0;">' + VNA.format.escapeHtml(fare.label) + '</h3>' +
          '</div>' +
          '<div class="price-text">' + VNA.format.formatCurrency(fare.price) + '</div>' +
        '</div>' +
        '<ul class="fare-benefits">' + benefitsHtml + '</ul>' +
        '<div style="margin-top:auto;font-weight:600;color:var(--color-primary);">' +
          '<span class="fare-status-text">' + (selectedCabin === cabinKey ? "✓ Đang chọn hạng vé này" : "Nhấn để chọn hạng vé") + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  function syncSelectedFareUI() {
    if (!currentFlight) return;
    var fare = currentFlight.fares[selectedCabin];
    var labelEl = document.getElementById("selected-fare-label");
    var priceEl = document.getElementById("selected-fare-price");
    if (labelEl) labelEl.textContent = fare.label;
    if (priceEl) priceEl.textContent = VNA.format.formatCurrency(fare.price) + " / khách";

    document.querySelectorAll(".fare-card").forEach(function (card) {
      var isSelected = card.getAttribute("data-cabin") === selectedCabin;
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-pressed", isSelected ? "true" : "false");
      var statusEl = card.querySelector(".fare-status-text");
      if (statusEl) {
        statusEl.textContent = isSelected ? "✓ Đang chọn hạng vé này" : "Nhấn để chọn hạng vé";
      }
    });
  }

  function bindFareSelection() {
    document.querySelectorAll(".fare-card").forEach(function (card) {
      function selectThis() {
        selectedCabin = card.getAttribute("data-cabin");
        syncSelectedFareUI();
      }
      card.addEventListener("click", selectThis);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectThis();
        }
      });
    });

    var addBtn = document.getElementById("add-flight-to-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (!currentFlight) return;
        var fare = currentFlight.fares[selectedCabin];
        VNA.storage.addToCart({
          cartItemId: "flight_" + currentFlight.id + "_" + selectedCabin,
          type: "flight",
          itemId: currentFlight.id,
          title: currentFlight.fromCity + " (" + currentFlight.fromCode + ") → " + currentFlight.toCity + " (" + currentFlight.toCode + ")",
          subtitle: currentFlight.airlineName + " • " + currentFlight.flightNumber + " • " + fare.label + " • " + currentFlight.aircraft,
          departDate: currentFlight.departDate,
          departTime: currentFlight.departTime,
          fareClass: selectedCabin,
          unitPrice: fare.price,
          quantity: 1
        });
        VNA.layout.showToast("Đã thêm chuyến bay " + currentFlight.flightNumber + " (" + fare.label + ") vào Giỏ Hàng!");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("flights");
    renderFlightDetail();
  });
})(window.VNA = window.VNA || {});

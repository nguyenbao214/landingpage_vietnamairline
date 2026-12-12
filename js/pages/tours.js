(function (VNA) {
  var state = {
    sort: "asc",
    airlines: [],
    timeSlots: [],
    highlightTourId: ""
  };

  function getCheckedValues(name) {
    return Array.prototype.slice.call(
      document.querySelectorAll('input[name="' + name + '"]:checked')
    ).map(function (el) {
      return el.value;
    });
  }

  function renderAirlineFilters() {
    var container = document.getElementById("tour-airline-options");
    if (!container) return;

    container.innerHTML = VNA.AIRLINES.map(function (airline) {
      return (
        '<label class="filter-option">' +
          '<input type="checkbox" name="tourAirline" value="' + VNA.format.escapeHtml(airline.id) + '">' +
          '<span>' + VNA.format.escapeHtml(airline.name) + '</span>' +
        '</label>'
      );
    }).join("");
  }

  function readFiltersFromDOM() {
    var sortEl = document.getElementById("tour-sort-price");
    state.sort = sortEl ? sortEl.value : "asc";
    state.airlines = getCheckedValues("tourAirline");
    state.timeSlots = getCheckedValues("tourTimeSlot");
  }

  function renderTours() {
    var listEl = document.getElementById("tours-results-list");
    var countEl = document.getElementById("tours-count-label");
    if (!listEl || !countEl) return;

    var filtered = VNA.TOURS.filter(function (tour) {
      if (state.airlines.length > 0 && state.airlines.indexOf(tour.airlineId) === -1) return false;
      if (!VNA.format.matchesTimeSlot(tour.departTime, state.timeSlots)) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      var diff = a.price - b.price;
      return state.sort === "desc" ? -diff : diff;
    });

    countEl.textContent = "Hiển thị " + filtered.length + " tour du lịch";

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<h3>Không có tour phù hợp</h3>' +
          '<p>Vui lòng thử bỏ bớt điều kiện lọc để xem tất cả các tour hiện có.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-reset-tours">Xem tất cả tour</button>' +
        '</div>';
      var emptyBtn = document.getElementById("empty-reset-tours");
      if (emptyBtn) emptyBtn.addEventListener("click", resetAllFilters);
      return;
    }

    listEl.innerHTML = filtered.map(function (tour) {
      var airline = VNA.layout.getAirlineById(tour.airlineId);
      var logo = airline ? airline.logo : "images/logo-vietnamairlines.png";
      var isHighlighted = state.highlightTourId && state.highlightTourId === tour.id;
      var servicesHtml = tour.services.map(function (svc) {
        return '<span class="service-tag">' + VNA.format.escapeHtml(svc) + '</span>';
      }).join("");

      return (
        '<article class="card tour-list-card ' + (isHighlighted ? "highlighted" : "") + '" id="tour-card-' + VNA.format.escapeHtml(tour.id) + '">' +
          '<img src="' + VNA.format.escapeHtml(tour.thumbnail) + '" alt="' + VNA.format.escapeHtml(tour.title) + '" width="600" height="400" class="tour-list-thumb">' +
          '<div class="tour-list-body">' +
            '<div class="tour-list-top">' +
              '<div>' +
                '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">' +
                  '<span class="badge badge-primary">' + VNA.format.escapeHtml(tour.durationDaysNights) + '</span>' +
                  '<span style="font-size:0.85rem;color:var(--text-muted);">Hãng du lịch: ' + VNA.format.escapeHtml(tour.travelAgency) + '</span>' +
                '</div>' +
                '<h3 style="margin-bottom:0;font-size:1.2rem;">' + VNA.format.escapeHtml(tour.title) + '</h3>' +
              '</div>' +
              '<div class="airline-inline">' +
                '<img src="' + VNA.format.escapeHtml(logo) + '" alt="' + VNA.format.escapeHtml(tour.airlineName) + '">' +
              '</div>' +
            '</div>' +

            '<div class="tour-list-specs">' +
              '<div>Hãng bay: <strong>' + VNA.format.escapeHtml(tour.airlineName) + '</strong></div>' +
              '<div>Ngày cất cánh: <strong>' + VNA.format.formatDate(tour.departDate) + ' (' + VNA.format.escapeHtml(tour.departTime) + ')</strong></div>' +
              '<div>Thời gian bay: <strong>' + VNA.format.escapeHtml(tour.flightDuration) + '</strong></div>' +
              '<div>Hành trình bay: <strong>' + VNA.format.escapeHtml(tour.fromCity + " → " + tour.toCity) + '</strong></div>' +
            '</div>' +

            '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + servicesHtml + '</div>' +

            '<div class="tour-list-bottom">' +
              '<div>' +
                '<span style="font-size:0.82rem;color:var(--text-muted);display:block;">Giá trọn gói / khách</span>' +
                '<span class="price-text">' + VNA.format.formatCurrency(tour.price) + '</span>' +
              '</div>' +
              '<a href="tour-detail.html?id=' + encodeURIComponent(tour.id) + '" class="btn btn-primary">Chọn tour</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    if (state.highlightTourId) {
      var target = document.getElementById("tour-card-" + state.highlightTourId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      state.highlightTourId = "";
    }
  }

  function resetAllFilters() {
    document.getElementById("tour-sort-price").value = "asc";
    document.querySelectorAll('input[name="tourAirline"], input[name="tourTimeSlot"]').forEach(function (el) {
      el.checked = false;
    });
    readFiltersFromDOM();
    renderTours();
  }

  function bindEvents() {
    var sidebar = document.getElementById("tours-filter-sidebar");
    if (sidebar) {
      sidebar.addEventListener("change", function () {
        readFiltersFromDOM();
        renderTours();
      });
    }

    var resetBtn = document.getElementById("reset-tour-filters");
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

    var mobileToggle = document.getElementById("toggle-tour-filter");
    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("tours");
    var params = VNA.format.getQueryParams();
    if (params.tour) state.highlightTourId = params.tour;
    renderAirlineFilters();
    readFiltersFromDOM();
    renderTours();
    bindEvents();
  });
})(window.VNA = window.VNA || {});

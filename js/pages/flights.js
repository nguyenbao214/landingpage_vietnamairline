(function (VNA) {
  var state = {
    sort: "asc",
    tripType: "all",
    routeTypes: [],
    airlines: [],
    timeSlots: [],
    cabin: "economy",
    from: "",
    to: ""
  };

  function getCheckedValues(name) {
    return Array.prototype.slice.call(
      document.querySelectorAll('input[name="' + name + '"]:checked')
    ).map(function (el) {
      return el.value;
    });
  }

  function renderAirlineFilters() {
    var container = document.getElementById("filter-airline-options");
    if (!container) return;

    container.innerHTML = VNA.AIRLINES.map(function (airline) {
      return (
        '<label class="filter-option">' +
          '<input type="checkbox" name="filterAirline" value="' + VNA.format.escapeHtml(airline.id) + '">' +
          '<span>' + VNA.format.escapeHtml(airline.name) + '</span>' +
        '</label>'
      );
    }).join("");
  }

  function applyQueryParams() {
    var params = VNA.format.getQueryParams();

    if (params.airline) {
      var cb = document.querySelector('input[name="filterAirline"][value="' + params.airline + '"]');
      if (cb) {
        cb.checked = true;
        state.airlines = [params.airline];
      }
    }

    if (params.tripType === "one-way" || params.tripType === "round-trip") {
      var radio = document.querySelector('input[name="filterTripType"][value="' + params.tripType + '"]');
      if (radio) {
        radio.checked = true;
        state.tripType = params.tripType;
      }
    }

    if (params.from) state.from = params.from;
    if (params.to) state.to = params.to;

    updateRouteBanner();
  }

  function updateRouteBanner() {
    var subtitle = document.getElementById("flights-route-subtitle");
    var clearRouteBtn = document.getElementById("show-all-routes-btn");
    if (!subtitle || !clearRouteBtn) return;

    if (state.from || state.to) {
      var fromLabel = state.from || "Mọi điểm đi";
      var toLabel = state.to || "Mọi điểm đến";
      subtitle.textContent = "Đang lọc hành trình: " + fromLabel + " → " + toLabel;
      clearRouteBtn.style.display = "inline-flex";
    } else {
      subtitle.textContent = "Tìm kiếm và lọc chuyến bay phù hợp với hành trình của bạn.";
      clearRouteBtn.style.display = "none";
    }
  }

  function readFiltersFromDOM() {
    var sortEl = document.getElementById("flight-sort-price");
    var tripEl = document.querySelector('input[name="filterTripType"]:checked');
    var cabinEl = document.querySelector('input[name="filterCabin"]:checked');

    state.sort = sortEl ? sortEl.value : "asc";
    state.tripType = tripEl ? tripEl.value : "all";
    state.routeTypes = getCheckedValues("filterRouteType");
    state.airlines = getCheckedValues("filterAirline");
    state.timeSlots = getCheckedValues("filterTimeSlot");
    state.cabin = cabinEl ? cabinEl.value : "economy";
  }

  function getFlightPrice(flight) {
    return state.cabin === "business" ? flight.fares.business.price : flight.fares.economy.price;
  }

  function renderFlights() {
    var listEl = document.getElementById("flights-results-list");
    var countEl = document.getElementById("flights-count-label");
    if (!listEl || !countEl) return;

    var filtered = VNA.FLIGHTS.filter(function (f) {
      if (state.from && f.fromCode !== state.from) return false;
      if (state.to && f.toCode !== state.to) return false;
      if (state.tripType !== "all" && f.tripTypes.indexOf(state.tripType) === -1) return false;
      if (state.routeTypes.length > 0 && state.routeTypes.indexOf(f.routeType) === -1) return false;
      if (state.airlines.length > 0 && state.airlines.indexOf(f.airlineId) === -1) return false;
      if (!VNA.format.matchesTimeSlot(f.departTime, state.timeSlots)) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      var diff = getFlightPrice(a) - getFlightPrice(b);
      return state.sort === "desc" ? -diff : diff;
    });

    countEl.textContent = "Tìm thấy " + filtered.length + " chuyến bay (" +
      (state.cabin === "business" ? "Hạng Thương Gia" : "Hạng Phổ Thông") + ")";

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">' +
          '<h3>Không tìm thấy chuyến bay phù hợp</h3>' +
          '<p>Vui lòng thử bỏ bớt bộ lọc hoặc xem toàn bộ các chặng bay hiện có.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-reset-flights">Xem tất cả chuyến bay</button>' +
        '</div>';
      var emptyReset = document.getElementById("empty-reset-flights");
      if (emptyReset) {
        emptyReset.addEventListener("click", resetAllFilters);
      }
      return;
    }

    listEl.innerHTML = filtered.map(function (flight) {
      var airline = VNA.layout.getAirlineById(flight.airlineId);
      var logo = airline ? airline.logo : "images/logo-vietnamairlines.png";
      var price = getFlightPrice(flight);
      var cabinLabel = state.cabin === "business" ? "Hạng Thương Gia" : "Hạng Phổ Thông";
      var servicesHtml = flight.services.map(function (svc) {
        return '<span class="service-tag">' + VNA.format.escapeHtml(svc) + '</span>';
      }).join("");

      return (
        '<article class="card flight-card">' +
          '<div class="flight-airline-col">' +
            '<div class="airline-inline">' +
              '<img src="' + VNA.format.escapeHtml(logo) + '" alt="' + VNA.format.escapeHtml(flight.airlineName) + '">' +
              '<div>' +
                '<strong>' + VNA.format.escapeHtml(flight.airlineName) + '</strong>' +
                '<div style="font-size:0.82rem;color:var(--text-muted);">' + VNA.format.escapeHtml(flight.flightNumber) + ' • ' + VNA.format.escapeHtml(flight.aircraft) + '</div>' +
              '</div>' +
            '</div>' +
            '<div style="font-size:0.85rem;color:var(--text-muted);">Ngày cất cánh: <strong>' + VNA.format.formatDate(flight.departDate) + '</strong></div>' +
          '</div>' +

          '<div class="flight-route-col">' +
            '<div class="flight-timeline">' +
              '<div class="flight-point">' +
                '<span class="flight-time">' + VNA.format.escapeHtml(flight.departTime) + '</span>' +
                '<span class="flight-code">' + VNA.format.escapeHtml(flight.fromCity + " (" + flight.fromCode + ")") + '</span>' +
              '</div>' +
              '<div class="flight-duration-bar">' +
                '<div>' + VNA.format.escapeHtml(flight.durationText) + '</div>' +
                '<div class="flight-duration-line"></div>' +
                '<div>' + VNA.format.escapeHtml(flight.stopsText) + '</div>' +
              '</div>' +
              '<div class="flight-point" style="text-align:right;">' +
                '<span class="flight-time">' + VNA.format.escapeHtml(flight.arriveTime) + '</span>' +
                '<span class="flight-code">' + VNA.format.escapeHtml(flight.toCity + " (" + flight.toCode + ")") + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="flight-meta-row">' + servicesHtml + '</div>' +
          '</div>' +

          '<div class="flight-price-col">' +
            '<span class="badge ' + (state.cabin === "business" ? "badge-accent" : "badge-primary") + '">' + cabinLabel + '</span>' +
            '<div class="price-text">' + VNA.format.formatCurrency(price) + '</div>' +
            '<span class="price-caption">/ khách</span>' +
            '<a href="flight-detail.html?id=' + encodeURIComponent(flight.id) + '&cabin=' + encodeURIComponent(state.cabin) + '" class="btn btn-primary">Chọn chuyến bay</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function resetAllFilters() {
    document.getElementById("flight-sort-price").value = "asc";
    document.querySelector('input[name="filterTripType"][value="all"]').checked = true;
    document.querySelector('input[name="filterCabin"][value="economy"]').checked = true;
    document.querySelectorAll('input[name="filterRouteType"], input[name="filterAirline"], input[name="filterTimeSlot"]').forEach(function (el) {
      el.checked = false;
    });
    state.from = "";
    state.to = "";
    updateRouteBanner();
    readFiltersFromDOM();
    renderFlights();
  }

  function bindEvents() {
    var sidebar = document.getElementById("flights-filter-sidebar");
    if (sidebar) {
      sidebar.addEventListener("change", function () {
        readFiltersFromDOM();
        renderFlights();
      });
    }

    var resetBtn = document.getElementById("reset-flight-filters");
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

    var clearRouteBtn = document.getElementById("show-all-routes-btn");
    if (clearRouteBtn) {
      clearRouteBtn.addEventListener("click", function () {
        state.from = "";
        state.to = "";
        updateRouteBanner();
        renderFlights();
      });
    }

    var mobileToggle = document.getElementById("toggle-flight-filter");
    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("flights");
    renderAirlineFilters();
    applyQueryParams();
    readFiltersFromDOM();
    renderFlights();
    bindEvents();
  });
})(window.VNA = window.VNA || {});

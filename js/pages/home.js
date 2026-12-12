(function (VNA) {
  function initAirportSelects() {
    var fromSelect = document.getElementById("search-from");
    var toSelect = document.getElementById("search-to");
    if (!fromSelect || !toSelect) return;

    var optionsHtml = '<option value="">Tất cả điểm</option>';
    VNA.AIRPORTS.forEach(function (ap) {
      optionsHtml += '<option value="' + VNA.format.escapeHtml(ap.code) + '">' +
        VNA.format.escapeHtml(ap.city + " (" + ap.code + ")") + '</option>';
    });

    fromSelect.innerHTML = optionsHtml;
    toSelect.innerHTML = optionsHtml;

    var saved = VNA.storage.getSearchState();
    fromSelect.value = saved && saved.from !== undefined ? saved.from : "HAN";
    toSelect.value = saved && saved.to !== undefined ? saved.to : "SGN";

    var departInput = document.getElementById("search-depart-date");
    var returnInput = document.getElementById("search-return-date");
    if (departInput) {
      departInput.value = (saved && saved.departDate) || "2026-12-15";
    }
    if (returnInput) {
      returnInput.value = (saved && saved.returnDate) || "2026-12-20";
    }

    if (saved && saved.tripType) {
      var radio = document.querySelector('input[name="tripType"][value="' + saved.tripType + '"]');
      if (radio) radio.checked = true;
    }
  }

  function syncTripTypeUI() {
    var selected = document.querySelector('input[name="tripType"]:checked');
    var returnInput = document.getElementById("search-return-date");
    var returnGroup = document.getElementById("return-date-group");
    if (!selected || !returnInput || !returnGroup) return;

    var isOneWay = selected.value === "one-way";
    returnInput.disabled = isOneWay;
    returnInput.required = !isOneWay;
    returnGroup.style.opacity = isOneWay ? "0.55" : "1";
  }

  function bindSearchForm() {
    var radios = document.querySelectorAll('input[name="tripType"]');
    radios.forEach(function (radio) {
      radio.addEventListener("change", syncTripTypeUI);
    });
    syncTripTypeUI();

    var form = document.getElementById("home-search-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var tripTypeEl = document.querySelector('input[name="tripType"]:checked');
      var tripType = tripTypeEl ? tripTypeEl.value : "round-trip";
      var from = document.getElementById("search-from").value;
      var to = document.getElementById("search-to").value;
      var departDate = document.getElementById("search-depart-date").value;
      var returnDate = tripType === "round-trip" ? document.getElementById("search-return-date").value : "";

      var searchState = {
        tripType: tripType,
        from: from,
        to: to,
        departDate: departDate,
        returnDate: returnDate
      };
      VNA.storage.saveSearchState(searchState);

      var params = new URLSearchParams();
      params.set("tripType", tripType);
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      if (departDate) params.set("departDate", departDate);
      if (returnDate) params.set("returnDate", returnDate);

      window.location.href = "flights.html?" + params.toString();
    });
  }

  function renderFeaturedTours() {
    var grid = document.getElementById("home-tours-grid");
    if (!grid) return;

    var featured = VNA.TOURS.filter(function (t) {
      return t.featured;
    }).slice(0, 8);

    grid.innerHTML = featured.map(function (tour) {
      return (
        '<a href="tours.html?tour=' + encodeURIComponent(tour.id) + '" class="card tour-card">' +
          '<img src="' + VNA.format.escapeHtml(tour.thumbnail) + '" alt="' + VNA.format.escapeHtml(tour.title) + '" width="600" height="400" class="tour-thumb">' +
          '<div class="tour-card-body">' +
            '<div class="tour-card-meta">' +
              '<span class="badge badge-primary">' + VNA.format.escapeHtml(tour.durationDaysNights) + '</span>' +
              '<span>' + VNA.format.escapeHtml(tour.airlineName) + '</span>' +
            '</div>' +
            '<h3 class="tour-card-title">' + VNA.format.escapeHtml(tour.title) + '</h3>' +
            '<div class="tour-card-agency">Hãng du lịch: ' + VNA.format.escapeHtml(tour.travelAgency) + '</div>' +
            '<div class="tour-card-footer">' +
              '<span class="price-text">' + VNA.format.formatCurrency(tour.price) + '</span>' +
              '<span style="font-size:0.85rem;font-weight:600;color:var(--color-primary);">Xem Tour →</span>' +
            '</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  function renderAirlines() {
    var grid = document.getElementById("home-airlines-grid");
    if (!grid) return;

    grid.innerHTML = VNA.AIRLINES.map(function (airline) {
      return (
        '<a href="flights.html?airline=' + encodeURIComponent(airline.id) + '" class="card airline-logo-card">' +
          '<img src="' + VNA.format.escapeHtml(airline.logo) + '" alt="Logo ' + VNA.format.escapeHtml(airline.name) + '">' +
          '<strong>' + VNA.format.escapeHtml(airline.name) + '</strong>' +
          '<span>' + VNA.format.escapeHtml(airline.description) + '</span>' +
        '</a>'
      );
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("home");
    initAirportSelects();
    bindSearchForm();
    renderFeaturedTours();
    renderAirlines();
  });
})(window.VNA = window.VNA || {});

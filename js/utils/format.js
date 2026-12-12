(function (VNA) {
  function formatCurrency(amount) {
    var num = Number(amount) || 0;
    return new Intl.NumberFormat("vi-VN").format(num) + " ₫";
  }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    var parts = String(dateStr).split("-");
    if (parts.length !== 3) return escapeHtml(dateStr);
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getHourFromTime(timeStr) {
    if (!timeStr) return 0;
    var parts = String(timeStr).split(":");
    return parseInt(parts[0], 10) || 0;
  }

  function matchesTimeSlot(timeStr, slots) {
    if (!slots || slots.length === 0) return true;
    var hour = getHourFromTime(timeStr);
    return slots.some(function (slot) {
      if (slot === "early") return hour >= 0 && hour < 6;
      if (slot === "morning") return hour >= 6 && hour < 12;
      if (slot === "afternoon") return hour >= 12 && hour < 18;
      if (slot === "evening") return hour >= 18 && hour < 24;
      return true;
    });
  }

  function getQueryParams() {
    var params = {};
    var search = new URLSearchParams(window.location.search);
    search.forEach(function (value, key) {
      params[key] = value;
    });
    return params;
  }

  VNA.format = {
    formatCurrency: formatCurrency,
    formatDate: formatDate,
    escapeHtml: escapeHtml,
    getHourFromTime: getHourFromTime,
    matchesTimeSlot: matchesTimeSlot,
    getQueryParams: getQueryParams
  };
})(window.VNA = window.VNA || {});

(function (VNA) {
  function renderCart() {
    var root = document.getElementById("cart-page-root");
    if (!root) return;

    var cart = VNA.storage.getCart();

    if (cart.length === 0) {
      root.innerHTML =
        '<div style="padding: 36px 0 48px;">' +
          '<div class="empty-state">' +
            '<h2>Giỏ Hàng đang trống</h2>' +
            '<p>Bạn chưa chọn chuyến bay hoặc tour du lịch nào.</p>' +
            '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
              '<a href="flights.html" class="btn btn-primary">Tìm chuyến bay</a>' +
              '<a href="tours.html" class="btn btn-outline">Khám phá Tour du lịch</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var totalItems = 0;
    var totalAmount = 0;

    var itemsHtml = cart.map(function (item) {
      var lineTotal = item.unitPrice * item.quantity;
      totalItems += item.quantity;
      totalAmount += lineTotal;

      var typeBadge = item.type === "flight"
        ? '<span class="badge badge-primary">Chuyến bay</span>'
        : '<span class="badge badge-accent">Tour du lịch</span>';

      var detailUrl = item.type === "flight"
        ? "flight-detail.html?id=" + encodeURIComponent(item.itemId) + (item.fareClass ? "&cabin=" + encodeURIComponent(item.fareClass) : "")
        : "tour-detail.html?id=" + encodeURIComponent(item.itemId);

      return (
        '<article class="card cart-item-card">' +
          '<div class="cart-item-info">' +
            '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
              typeBadge +
              '<span style="font-size:0.85rem;color:var(--text-muted);">Khởi hành: ' +
                VNA.format.formatDate(item.departDate) + ' • ' + VNA.format.escapeHtml(item.departTime) +
              '</span>' +
            '</div>' +
            '<h3 style="margin-bottom:4px;"><a href="' + detailUrl + '">' + VNA.format.escapeHtml(item.title) + '</a></h3>' +
            '<div style="font-size:0.9rem;color:var(--text-muted);">' + VNA.format.escapeHtml(item.subtitle) + '</div>' +
          '</div>' +

          '<div class="cart-item-actions">' +
            '<div class="qty-control" aria-label="Số lượng">' +
              '<button type="button" class="qty-dec-btn" data-id="' + VNA.format.escapeHtml(item.cartItemId) + '" aria-label="Giảm số lượng">−</button>' +
              '<span>' + item.quantity + '</span>' +
              '<button type="button" class="qty-inc-btn" data-id="' + VNA.format.escapeHtml(item.cartItemId) + '" aria-label="Tăng số lượng">+</button>' +
            '</div>' +
            '<div style="min-width:130px;text-align:right;">' +
              '<div class="price-text" style="font-size:1.1rem;">' + VNA.format.formatCurrency(lineTotal) + '</div>' +
              '<div style="font-size:0.8rem;color:var(--text-muted);">' + VNA.format.formatCurrency(item.unitPrice) + ' / khách</div>' +
            '</div>' +
            '<button type="button" class="btn btn-danger-outline remove-item-btn" data-id="' + VNA.format.escapeHtml(item.cartItemId) + '">Xóa</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    root.innerHTML =
      '<div class="cart-layout">' +
        '<section class="cart-items-list" aria-label="Danh sách mục trong giỏ hàng">' +
          itemsHtml +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
            '<a href="flights.html" class="btn btn-ghost">← Tiếp tục chọn vé / tour</a>' +
            '<button type="button" class="btn btn-danger-outline" id="clear-cart-btn">Xóa toàn bộ giỏ hàng</button>' +
          '</div>' +
        '</section>' +

        '<aside class="card cart-summary-card" aria-label="Tổng kết giỏ hàng">' +
          '<h2 style="margin-bottom:16px;">Tổng kết đặt chỗ</h2>' +
          '<div class="summary-row"><span>Số mục đã chọn</span><strong>' + cart.length + '</strong></div>' +
          '<div class="summary-row"><span>Tổng số vé / khách</span><strong>' + totalItems + '</strong></div>' +
          '<div class="summary-row"><span>Thuế &amp; phí sân bay</span><strong>Đã bao gồm</strong></div>' +
          '<div class="summary-total">' +
            '<span>Tổng thanh toán</span>' +
            '<span class="price-text">' + VNA.format.formatCurrency(totalAmount) + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-lg" id="checkout-btn" style="width:100%;margin-top:18px;">Xác nhận đặt chỗ</button>' +
        '</aside>' +
      '</div>';

    bindCartActions(totalItems, totalAmount);
  }

  function bindCartActions(totalItems, totalAmount) {
    document.querySelectorAll(".qty-dec-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        VNA.storage.updateCartQuantity(btn.getAttribute("data-id"), -1);
        renderCart();
      });
    });

    document.querySelectorAll(".qty-inc-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        VNA.storage.updateCartQuantity(btn.getAttribute("data-id"), 1);
        renderCart();
      });
    });

    document.querySelectorAll(".remove-item-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        VNA.storage.removeFromCart(btn.getAttribute("data-id"));
        renderCart();
      });
    });

    var clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        VNA.storage.clearCart();
        renderCart();
      });
    }

    var checkoutBtn = document.getElementById("checkout-btn");
    var modal = document.getElementById("checkout-modal");
    var summary = document.getElementById("checkout-modal-summary");
    if (checkoutBtn && modal && summary) {
      checkoutBtn.addEventListener("click", function () {
        var code = "VNA-" + Math.floor(100000 + Math.random() * 900000);
        summary.textContent = "Mã đặt chỗ mô phỏng: " + code + " • Tổng cộng " + totalItems + " vé/khách • Tổng tiền " + VNA.format.formatCurrency(totalAmount) + ".";
        VNA.storage.clearCart();
        renderCart();
        modal.classList.add("open");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    VNA.layout.initLayout("cart");
    renderCart();

    var modal = document.getElementById("checkout-modal");
    var closeBtn = document.getElementById("close-checkout-modal");
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () {
        modal.classList.remove("open");
      });
    }
  });
})(window.VNA = window.VNA || {});

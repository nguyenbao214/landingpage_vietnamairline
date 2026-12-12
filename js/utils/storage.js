(function (VNA) {
  var CART_KEY = "vna_cart";
  var SEARCH_KEY = "vna_search";

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getCart() {
    var items = readJson(CART_KEY, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(items) {
    writeJson(CART_KEY, items);
    if (VNA.layout && typeof VNA.layout.updateCartBadge === "function") {
      VNA.layout.updateCartBadge();
    }
  }

  function addToCart(item) {
    var cart = getCart();
    var existing = cart.find(function (entry) {
      return entry.cartItemId === item.cartItemId;
    });

    if (existing) {
      existing.quantity += item.quantity || 1;
    } else {
      cart.push({
        cartItemId: item.cartItemId,
        type: item.type,
        itemId: item.itemId,
        title: item.title,
        subtitle: item.subtitle,
        departDate: item.departDate,
        departTime: item.departTime,
        fareClass: item.fareClass || "",
        unitPrice: Number(item.unitPrice) || 0,
        quantity: item.quantity || 1
      });
    }

    saveCart(cart);
    return cart;
  }

  function updateCartQuantity(cartItemId, delta) {
    var cart = getCart();
    var next = [];
    cart.forEach(function (item) {
      if (item.cartItemId === cartItemId) {
        var qty = item.quantity + delta;
        if (qty > 0) {
          item.quantity = qty;
          next.push(item);
        }
      } else {
        next.push(item);
      }
    });
    saveCart(next);
    return next;
  }

  function removeFromCart(cartItemId) {
    var cart = getCart().filter(function (item) {
      return item.cartItemId !== cartItemId;
    });
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + (Number(item.quantity) || 0);
    }, 0);
  }

  function getSearchState() {
    return readJson(SEARCH_KEY, null);
  }

  function saveSearchState(state) {
    writeJson(SEARCH_KEY, state);
  }

  VNA.storage = {
    getCart: getCart,
    saveCart: saveCart,
    addToCart: addToCart,
    updateCartQuantity: updateCartQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getSearchState: getSearchState,
    saveSearchState: saveSearchState
  };
})(window.VNA = window.VNA || {});

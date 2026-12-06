// ==========================================================================
// LambuMart - orders page
// Renders orders saved in localStorage.
// ==========================================================================

(function () {
  "use strict";

  var list = document.getElementById("ordersList");
  if (!list) {
    return;
  }

  var catalog = window.LambuMart;
  var emptyState = document.getElementById("ordersEmpty");
  var ORDERS_KEY = "lambumart-orders";

  function loadOrders() {
    try {
      var saved = window.localStorage.getItem(ORDERS_KEY);
      if (!saved) {
        return [];
      }
      var parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) {
        return "";
      }
      return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
      });
    } catch (error) {
      return "";
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function render() {
    var orders = loadOrders();

    if (!orders.length) {
      list.innerHTML = "";
      list.hidden = true;
      if (emptyState) {
        emptyState.hidden = false;
      }
      return;
    }

    // Newest first.
    orders = orders.slice().reverse();

    list.hidden = false;
    if (emptyState) {
      emptyState.hidden = true;
    }

    list.innerHTML = orders
      .map(function (order) {
        var items = Array.isArray(order.items) ? order.items : [];
        var itemCount = order.itemCount || items.reduce(function (n, it) { return n + (Number(it.quantity) || 0); }, 0);
        var itemLabel = itemCount === 1 ? "item" : "items";
        var total = typeof order.total === "number" ? order.total : 0;
        var status = order.status || "Placed";
        var date = formatDate(order.date);
        var id = order.id || "Order";

        var itemsHtml = items
          .map(function (it) {
            var name = escapeHtml(it.name || "Item");
            var qty = Number(it.quantity) || 0;
            var line = (Number(it.price) || 0) * qty;
            return (
              '<li class="order-line">' +
                '<span class="order-line-name">' + name + ' <span class="order-line-qty">x' + qty + '</span></span>' +
                '<span class="order-line-price">' + catalog.formatPrice(line) + '</span>' +
              '</li>'
            );
          })
          .join("");

        return (
          '<article class="order-card">' +
            '<div class="order-card-head">' +
              '<div>' +
                '<p class="order-id">' + escapeHtml(id) + '</p>' +
                '<p class="order-date">' + escapeHtml(date) + '</p>' +
              '</div>' +
              '<span class="order-status">' + escapeHtml(status) + '</span>' +
            '</div>' +
            '<ul class="order-lines">' + itemsHtml + '</ul>' +
            '<div class="order-card-foot">' +
              '<span class="order-count">' + itemCount + ' ' + itemLabel + '</span>' +
              '<span class="order-total">Total <strong>' + catalog.formatPrice(total) + '</strong></span>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");
  }

  window.addEventListener("storage", function (event) {
    if (event.key === ORDERS_KEY) {
      render();
    }
  });

  render();
})();

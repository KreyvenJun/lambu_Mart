// ==========================================================================
// LambuMart - cart page
// Renders the cart, handles quantity changes, removal and checkout.
// ==========================================================================

(function () {
  "use strict";

  var list = document.getElementById("cartList");
  if (!list) {
    return;
  }

  var catalog = window.LambuMart;
  var app = window.LambuApp;

  var emptyState = document.getElementById("cartEmpty");
  var clearBtn = document.getElementById("clearCartBtn");
  var checkoutBtn = document.getElementById("checkoutBtn");
  var summaryItems = document.getElementById("summaryItems");
  var summarySubtotal = document.getElementById("summarySubtotal");
  var summaryTotal = document.getElementById("summaryTotal");

  function lineTotal(item, product) {
    return product.price * item.quantity;
  }

  function render() {
    var cart = app.getCart();

    // Resolve items against the catalogue (drop anything unknown).
    var rows = cart
      .map(function (item) {
        var product = catalog.findProduct(item.id);
        if (!product) {
          return null;
        }
        return { item: item, product: product };
      })
      .filter(Boolean);

    var isEmpty = rows.length === 0;

    if (emptyState) {
      emptyState.hidden = !isEmpty;
    }
    if (clearBtn) {
      clearBtn.hidden = isEmpty;
    }
    list.hidden = isEmpty;

    if (isEmpty) {
      list.innerHTML = "";
      updateSummary(0, 0);
      return;
    }

    var totalQty = 0;
    var subtotal = 0;

    list.innerHTML = rows
      .map(function (row) {
        var item = row.item;
        var product = row.product;
        var qty = item.quantity;
        var total = lineTotal(item, product);
        totalQty += qty;
        subtotal += total;

        return (
          '<article class="cart-item" data-id="' + product.id + '">' +
            '<div class="cart-item-media" style="--tile-a:' + product.tintA + ';--tile-b:' + product.tintB + ';">' +
              '<div class="cart-item-fallback" aria-hidden="true">' + product.art + '</div>' +
              '<img src="' + product.image + '" alt="' + product.alt + '" loading="lazy">' +
            '</div>' +
            '<div class="cart-item-body">' +
              '<div class="cart-item-top">' +
                '<div class="cart-item-info">' +
                  '<p class="cart-item-brand">' + product.brand + '</p>' +
                  '<h3 class="cart-item-name">' + product.name + '</h3>' +
                  '<p class="cart-item-unit">' + product.unit + '</p>' +
                '</div>' +
                '<button class="cart-remove" type="button" data-action="remove" data-id="' + product.id + '" aria-label="Remove ' + product.name + ' from cart" title="Remove">' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
                    '<path d="M6 6l12 12M18 6 6 18"></path>' +
                  '</svg>' +
                '</button>' +
              '</div>' +
              '<div class="cart-item-bottom">' +
                '<div class="cart-qty" aria-label="Quantity for ' + product.name + '">' +
                  '<button class="cart-qty-btn" type="button" data-action="decrease" data-id="' + product.id + '" aria-label="Decrease quantity of ' + product.name + '">&#8722;</button>' +
                  '<span class="cart-qty-value" aria-live="polite">' + qty + '</span>' +
                  '<button class="cart-qty-btn" type="button" data-action="increase" data-id="' + product.id + '" aria-label="Increase quantity of ' + product.name + '">+</button>' +
                '</div>' +
                '<p class="cart-line-total">' +
                  '<span class="cart-line-label">Total</span>' +
                  '<span class="cart-line-price">' + catalog.formatPrice(total) + '</span>' +
                '</p>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    // Wire up image fallbacks.
    list.querySelectorAll(".cart-item-media").forEach(function (media) {
      app.watchImage(media.querySelector("img"), media);
    });

    updateSummary(totalQty, subtotal);
  }

  function updateSummary(totalQty, subtotal) {
    var itemLabel = totalQty === 1 ? "item" : "items";

    if (summaryItems) {
      summaryItems.textContent = totalQty + " " + itemLabel;
    }
    if (summarySubtotal) {
      summarySubtotal.textContent = catalog.formatPrice(subtotal);
    }
    if (summaryTotal) {
      summaryTotal.textContent = catalog.formatPrice(subtotal);
    }
    if (checkoutBtn) {
      checkoutBtn.disabled = totalQty === 0;
    }
  }

  function getItemQuantity(productId) {
    var cart = app.getCart();
    var found = cart.find(function (item) {
      return item.id === productId;
    });
    return found ? found.quantity : 0;
  }

  // Handle quantity + remove actions via delegation.
  list.addEventListener("click", function (event) {
    var button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    var action = button.getAttribute("data-action");
    var id = button.getAttribute("data-id");
    if (!id) {
      return;
    }

    if (action === "remove") {
      var product = catalog.findProduct(id);
      app.removeFromCart(id);
      if (product) {
        app.showToast(product.shortName + " removed from cart.");
      }
      render();
      return;
    }

    if (action === "increase") {
      var current = getItemQuantity(id);
      if (current >= 99) {
        app.showToast("Maximum quantity reached.");
        return;
      }
      app.setQuantity(id, current + 1);
      render();
      return;
    }

    if (action === "decrease") {
      var currentQty = getItemQuantity(id);
      if (currentQty <= 1) {
        var prod = catalog.findProduct(id);
        app.removeFromCart(id);
        if (prod) {
          app.showToast(prod.shortName + " removed from cart.");
        }
      } else {
        app.setQuantity(id, currentQty - 1);
      }
      render();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (app.getCart().length === 0) {
        return;
      }
      app.clearCart();
      app.showToast("Cart cleared.");
      render();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      var cart = app.getCart();
      if (cart.length === 0) {
        return;
      }

      var items = cart
        .map(function (item) {
          var product = catalog.findProduct(item.id);
          if (!product) {
            return null;
          }
          return {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity
          };
        })
        .filter(Boolean);

      if (!items.length) {
        return;
      }

      var total = items.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
      }, 0);

      var order = {
        id: "LM-" + Date.now().toString(36).toUpperCase(),
        date: new Date().toISOString(),
        status: "Placed",
        itemCount: catalog.cartCount(cart),
        total: total,
        items: items
      };

      var orders = [];
      try {
        var saved = window.localStorage.getItem("lambumart-orders");
        if (saved) {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            orders = parsed;
          }
        }
      } catch (error) {
        orders = [];
      }

      orders.push(order);

      try {
        window.localStorage.setItem("lambumart-orders", JSON.stringify(orders));
      } catch (error) {
        app.showToast("Could not place order. Please try again.");
        return;
      }

      app.clearCart();
      window.location.href = "order.html";
    });
  }

  // Keep in sync if another tab changes the cart.
  window.addEventListener("storage", function (event) {
    if (event.key === "lambumart-cart") {
      // Reload local cart state from storage then re-render.
      var fresh = catalog.loadCart();
      var cart = app.getCart();
      cart.length = 0;
      fresh.forEach(function (item) {
        cart.push(item);
      });
      app.refreshCart(false);
      render();
    }
  });

  render();
})();

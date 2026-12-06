// ==========================================================================
// LambuMart - shared page shell
// Header, sidebar, cart count, notifications and toast messages.
// ==========================================================================

(function () {
  "use strict";

  var catalog = window.LambuMart;
  var page = document.body.getAttribute("data-page") || "home";

  var toast = document.getElementById("toast");
  var cartCount = document.getElementById("cartCount");
  var menuToggle = document.getElementById("menuToggle");
  var sidebar = document.getElementById("sidebar");
  var sidebarBackdrop = document.getElementById("sidebarBackdrop");
  var notificationButton = document.getElementById("notificationButton");
  var notificationPanel = document.getElementById("notificationPanel");
  var notificationBadge = document.getElementById("notificationBadge");
  var mobileQuery = window.matchMedia("(max-width: 768px)");

  var cart = catalog.loadCart();
  var sidebarOpen = !mobileQuery.matches;
  var notificationRead = false;
  var toastTimer = null;

  // ------------------------------------------------------------------------
  // Toast + cart
  // ------------------------------------------------------------------------

  function showToast(message) {
    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function refreshCart(animate) {
    if (!cartCount) {
      return;
    }

    var count = catalog.cartCount(cart);
    var itemLabel = count === 1 ? "item" : "items";

    cartCount.textContent = String(count);
    cartCount.setAttribute("aria-label", count + " " + itemLabel + " in cart");

    var cartLink = cartCount.closest(".cart-nav");
    if (cartLink) {
      cartLink.setAttribute("aria-label", "Cart, " + count + " " + itemLabel);
    }

    if (animate) {
      cartCount.classList.remove("pop");
      void cartCount.offsetWidth;
      cartCount.classList.add("pop");
    }
  }

  function addToCart(productId, button) {
    var product = catalog.findProduct(productId);
    if (!product) {
      return;
    }

    var existing = cart.find(function (item) {
      return item.id === productId;
    });

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }

    catalog.saveCart(cart);
    refreshCart(true);
    showToast(product.shortName + " added to cart.");

    if (button) {
      button.classList.remove("is-added");
      void button.offsetWidth;
      button.classList.add("is-added");

      window.setTimeout(function () {
        button.classList.remove("is-added");
      }, 650);
    }
  }

  function setQuantity(productId, quantity) {
    var index = cart.findIndex(function (item) {
      return item.id === productId;
    });

    if (index === -1) {
      return;
    }

    var next = Math.floor(Number(quantity));

    if (!isFinite(next) || next < 1) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = Math.min(99, next);
    }

    catalog.saveCart(cart);
    refreshCart(true);
  }

  function removeFromCart(productId) {
    var index = cart.findIndex(function (item) {
      return item.id === productId;
    });

    if (index === -1) {
      return;
    }

    cart.splice(index, 1);
    catalog.saveCart(cart);
    refreshCart(true);
  }

  function clearCart() {
    cart.length = 0;
    catalog.saveCart(cart);
    refreshCart(true);
  }

  // Show a drawn placeholder until a real image has loaded.
  function watchImage(image, container) {
    if (!image || !container) {
      return;
    }

    var markLoaded = function () {
      container.classList.remove("is-missing");
      container.classList.add("is-loaded");
    };

    var markMissing = function () {
      container.classList.remove("is-loaded");
      container.classList.add("is-missing");
    };

    image.addEventListener("load", markLoaded);
    image.addEventListener("error", markMissing);

    if (image.complete) {
      if (image.naturalWidth > 0) {
        markLoaded();
      } else {
        markMissing();
      }
    }
  }

  // ------------------------------------------------------------------------
  // Sidebar
  // ------------------------------------------------------------------------

  function syncSidebar() {
    if (!menuToggle || !sidebar) {
      return;
    }

    var isMobile = mobileQuery.matches;

    if (isMobile) {
      document.body.classList.remove("sidebar-collapsed");
      document.body.classList.toggle("sidebar-open", sidebarOpen);
    } else {
      document.body.classList.remove("sidebar-open");
      document.body.classList.toggle("sidebar-collapsed", !sidebarOpen);
    }

    menuToggle.setAttribute("aria-expanded", String(sidebarOpen));
    menuToggle.setAttribute(
      "aria-label",
      sidebarOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuToggle.classList.toggle("is-open", isMobile && sidebarOpen);

    if (sidebarOpen) {
      sidebar.removeAttribute("aria-hidden");
      sidebar.removeAttribute("inert");
    } else {
      sidebar.setAttribute("aria-hidden", "true");
      sidebar.setAttribute("inert", "");
    }
  }

  function setSidebar(open, returnFocus) {
    sidebarOpen = open;
    syncSidebar();

    if (!open && returnFocus && menuToggle) {
      menuToggle.focus();
    }
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      closeNotification();
      setSidebar(!sidebarOpen, false);
    });
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", function () {
      setSidebar(false, true);
    });
  }

  function handleBreakpointChange() {
    sidebarOpen = !mobileQuery.matches;
    syncSidebar();
  }

  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener("change", handleBreakpointChange);
  } else if (mobileQuery.addListener) {
    mobileQuery.addListener(handleBreakpointChange);
  }

  // ------------------------------------------------------------------------
  // Sidebar links
  // ------------------------------------------------------------------------

  document.querySelectorAll(".nav-item[data-page]").forEach(function (item) {
    var isCurrent = item.getAttribute("data-page") === page;

    item.classList.toggle("active", isCurrent);

    if (isCurrent) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  document.querySelectorAll("[data-placeholder]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      var label = link.getAttribute("data-placeholder") || "This";
      if (label === "Cart") {
        var count = catalog.cartCount(cart);
        var itemLabel = count === 1 ? "item" : "items";
        showToast("Cart page is coming soon. You have " + count + " " + itemLabel + " saved.");
      } else {
        showToast(label + " page is coming soon.");
      }

      if (mobileQuery.matches) {
        setSidebar(false, false);
      }
    });
  });

  // ------------------------------------------------------------------------
  // Notification panel
  // ------------------------------------------------------------------------

  function openNotification() {
    if (!notificationPanel || !notificationButton) {
      return;
    }

    notificationPanel.hidden = false;
    notificationButton.setAttribute("aria-expanded", "true");

    if (!notificationRead) {
      notificationRead = true;
      if (notificationBadge) {
        notificationBadge.classList.add("is-read");
      }
      notificationButton.setAttribute("aria-label", "Messages, no unread notifications");
    }
  }

  function closeNotification() {
    if (!notificationPanel || notificationPanel.hidden) {
      return;
    }

    notificationPanel.hidden = true;
    if (notificationButton) {
      notificationButton.setAttribute("aria-expanded", "false");
    }
  }

  if (notificationButton) {
    notificationButton.addEventListener("click", function () {
      if (notificationPanel && notificationPanel.hidden) {
        openNotification();
      } else {
        closeNotification();
      }
    });
  }

  document.addEventListener("click", function (event) {
    if (
      notificationPanel &&
      !notificationPanel.hidden &&
      !notificationPanel.contains(event.target) &&
      (!notificationButton || !notificationButton.contains(event.target))
    ) {
      closeNotification();
    }
  });

  // ------------------------------------------------------------------------
  // Escape key
  // ------------------------------------------------------------------------

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
      return;
    }

    if (notificationPanel && !notificationPanel.hidden) {
      closeNotification();
      if (notificationButton) {
        notificationButton.focus();
      }
      return;
    }

    if (sidebarOpen) {
      setSidebar(false, true);
    }
  });

  // ------------------------------------------------------------------------
  // Initial setup
  // ------------------------------------------------------------------------

  var brandLogo = document.getElementById("brandLogo");
  if (brandLogo) {
    watchImage(brandLogo, brandLogo.closest(".brand-mark"));
  }

  var bannerImage = document.getElementById("bannerImage");
  if (bannerImage) {
    watchImage(bannerImage, document.getElementById("banner"));
  }

  var shopHeroImage = document.getElementById("shopHeroImage");
  if (shopHeroImage) {
    watchImage(shopHeroImage, shopHeroImage.closest(".shop-hero"));
  }

  var yearLabel = document.querySelector("[data-year]");
  if (yearLabel) {
    yearLabel.textContent = String(new Date().getFullYear());
  }

  refreshCart(false);
  syncSidebar();

  // Shared helpers used by the page scripts.
  window.LambuApp = {
    showToast: showToast,
    addToCart: addToCart,
    setQuantity: setQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCart: function () {
      return cart;
    },
    refreshCart: refreshCart,
    watchImage: watchImage
  };
})();

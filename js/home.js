// ==========================================================================
// LambuMart - home page featured products
// ==========================================================================

(function () {
  "use strict";

  var grid = document.getElementById("productGrid");
  if (!grid) {
    return;
  }

  var products = window.LambuMart.featured;
  var formatPrice = window.LambuMart.formatPrice;

  function productCard(product) {
    return `
      <article class="product-card">
        <div class="product-media" style="--tile-a:${product.tintA};--tile-b:${product.tintB};">
          <span class="product-tag">${product.tag}</span>
          <div class="product-media-fallback" aria-hidden="true">${product.art}</div>
          <img src="${product.image}" alt="${product.alt}" loading="lazy">
        </div>
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-unit">${product.unit}</p>
          <div class="product-bottom">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-to-cart" type="button"
                    data-product-id="${product.id}"
                    aria-label="Add ${product.name} to cart"
                    title="Add to cart">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"
                   fill="none" stroke="currentColor" stroke-width="1.7"
                   stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 7H6"></path>
                <circle cx="9.7" cy="20" r="1.4"></circle>
                <circle cx="18" cy="20" r="1.4"></circle>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  grid.innerHTML = products.map(productCard).join("");

  grid.querySelectorAll(".product-media").forEach(function (media) {
    window.LambuApp.watchImage(media.querySelector("img"), media);
  });

  grid.addEventListener("click", function (event) {
    var button = event.target.closest(".add-to-cart");
    if (!button) {
      return;
    }

    window.LambuApp.addToCart(button.getAttribute("data-product-id"), button);
  });

  // "View all" opens the full shop page.
  var viewAllButton = document.getElementById("viewAllButton");
  if (viewAllButton) {
    viewAllButton.addEventListener("click", function () {
      window.location.href = "shop.html";
    });
  }
})();

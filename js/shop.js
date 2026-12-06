// ==========================================================================
// LambuMart - shop page catalogue, search and filters
// ==========================================================================

(function () {
  "use strict";

  var grid = document.getElementById("shopGrid");
  if (!grid) {
    return;
  }

  var products = window.LambuMart.products;
  var formatPrice = window.LambuMart.formatPrice;

  var searchForm = document.getElementById("shopSearchForm");
  var searchInput = document.getElementById("shopSearch");
  var chips = Array.prototype.slice.call(
    document.querySelectorAll("#categoryChips .chip")
  );
  var sortSelect = document.getElementById("sortSelect");
  var resultsCount = document.getElementById("resultsCount");
  var emptyState = document.getElementById("shopEmpty");
  var clearButton = document.getElementById("clearFilters");

  var activeCategory = "all";
  var query = "";
  var sort = "featured";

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

  function applyFilters() {
    var term = query.trim().toLowerCase();

    var list = products.filter(function (product) {
      var inCategory =
        activeCategory === "all" || product.category === activeCategory;

      var haystack = [
        product.name,
        product.brand,
        product.category,
        product.unit
      ]
        .join(" ")
        .toLowerCase();

      var matchesQuery = !term || haystack.indexOf(term) !== -1;

      return inCategory && matchesQuery;
    });

    if (sort === "price-asc") {
      list.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (sort === "price-desc") {
      list.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (sort === "name") {
      list.sort(function (a, b) {
        return a.name.localeCompare(b.name);
      });
    }

    render(list);
  }

  function render(list) {
    grid.innerHTML = list.map(productCard).join("");
    grid.hidden = list.length === 0;

    if (emptyState) {
      emptyState.hidden = list.length !== 0;
    }

    if (resultsCount) {
      resultsCount.textContent =
        list.length + (list.length === 1 ? " product" : " products");
    }

    grid.querySelectorAll(".product-media").forEach(function (media) {
      window.LambuApp.watchImage(media.querySelector("img"), media);
    });
  }

  function setCategory(category) {
    activeCategory = category;

    chips.forEach(function (chip) {
      var isActive = chip.getAttribute("data-category") === category;
      chip.classList.toggle("is-active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });

    applyFilters();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setCategory(chip.getAttribute("data-category") || "all");
    });
  });

  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      query = searchInput.value;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      sort = sortSelect.value;
      applyFilters();
    });
  }

  if (clearButton) {
    clearButton.addEventListener("click", function () {
      query = "";
      sort = "featured";

      if (searchInput) {
        searchInput.value = "";
      }
      if (sortSelect) {
        sortSelect.value = "featured";
      }

      setCategory("all");
    });
  }

  grid.addEventListener("click", function (event) {
    var button = event.target.closest(".add-to-cart");
    if (!button) {
      return;
    }

    window.LambuApp.addToCart(button.getAttribute("data-product-id"), button);
  });

  applyFilters();
})();

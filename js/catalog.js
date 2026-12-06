// ==========================================================================
// LambuMart - shared product catalogue + cart storage
// Loaded before app.js on every shopping page.
// ==========================================================================

(function () {
  "use strict";

  var products = [
    {
      id: "rice",
      brand: "Lambunao Grains",
      name: "Premium Well-Milled Rice",
      unit: "2 kg pack",
      category: "Rice & Pantry",
      tag: "Staple",
      shortName: "Premium rice",
      price: 100,
      tintA: "#eef6e5",
      tintB: "#d8e9cb",
      image: "img/img3.webp",
      alt: "Pack of premium well-milled rice",
      featured: true,
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M13 34h38l-3.2 14.2A6 6 0 0 1 41.9 53H22.1a6 6 0 0 1-5.9-4.8L13 34Z"></path>
          <path d="M11 34c0-2.8 2.2-5 5-5h32c2.8 0 5 2.2 5 5"></path>
          <path d="M25 22c0-3.5 2.6-5 2.6-8.5"></path>
          <path d="M33.5 22c0-4 3-5.5 3-9.5"></path>
          <path d="M42 22c0-3.5 2.6-5 2.6-8.5"></path>
        </svg>
      `
    },
    {
      id: "apples",
      brand: "Market Fresh",
      name: "Fresh Red Apples",
      unit: "500 g",
      category: "Fruits & Vegetables",
      tag: "Fresh",
      shortName: "Red apples",
      price: 25,
      tintA: "#fdeee4",
      tintB: "#f6d4bf",
      image: "img/img4.jpg",
      alt: "Fresh red apples",
      featured: true,
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M32 21c-4.2-4.4-12.4-4-16.4 2.2-4.8 7.6-1.7 21.6 6.8 27.7 4 2.9 6.4 1 9.6 1s5.6 1.9 9.6-1c8.5-6.1 11.6-20.1 6.8-27.7C44.4 17 36.2 16.6 32 21Z"></path>
          <path d="M32 21c0-5.5 2.2-9.6 7.6-12"></path>
          <path d="M39.6 9c2.4-2.7 6.2-3.6 9.4-2.4-.7 3.9-4 6.5-9.4 5.4"></path>
        </svg>
      `
    },
    {
      id: "yakult",
      brand: "Yakult",
      name: "Yakult Probiotic Drink",
      unit: "5 \u00d7 65 ml",
      category: "Beverages & Snacks",
      tag: "Chilled",
      shortName: "Yakult",
      price: 55,
      tintA: "#fdecec",
      tintB: "#f5d2d2",
      image: "img/img5.avif",
      alt: "Five-pack of Yakult probiotic drink",
      featured: true,
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M25 10h14v7l4 6v23a6 6 0 0 1-6 6H27a6 6 0 0 1-6-6V23l4-6v-7Z"></path>
          <path d="M25 17h14"></path>
          <path d="M21 30h22"></path>
          <path d="M30 42c0 3 2 5 5 5s5-2 5-5"></path>
        </svg>
      `
    },
    {
      id: "bangus",
      brand: "Lambunao Fresh",
      name: "Fresh Bangus",
      unit: "1 kg",
      category: "Fish & Seafood",
      tag: "Fresh catch",
      shortName: "Bangus",
      price: 180,
      tintA: "#e8f1fa",
      tintB: "#cfe1f2",
      image: "img/img6.webp",
      alt: "Fresh bangus from the market",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M10 32c10-11 26-11 36 0-10 11-26 11-36 0Z"></path>
          <path d="M46 32l10-8v16l-10-8Z"></path>
          <circle cx="22" cy="29" r="1.5" fill="currentColor" stroke="none"></circle>
        </svg>
      `
    },
    {
      id: "chicken",
      brand: "Lambunao Fresh",
      name: "Whole Chicken",
      unit: "1 kg",
      category: "Meat & Poultry",
      tag: "Farm fresh",
      shortName: "Chicken",
      price: 220,
      tintA: "#fdeee8",
      tintB: "#f6d4c6",
      image: "img/img7.webp",
      alt: "Whole fresh chicken",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M43 12c7.2 0 13 5.8 13 13s-5.8 13-13 13c-2.2 0-4.3-.5-6.1-1.5L23 50.5 13.5 41l14-13.9c-1-1.8-1.5-3.9-1.5-6.1 0-7.2 5.8-13 13-13Z"></path>
          <path d="M13 46l-2 2"></path>
          <path d="M10 43l-3 3"></path>
        </svg>
      `
    },
    {
      id: "banana",
      brand: "Lambunao Fresh",
      name: "Sweet Bananas",
      unit: "1 kg",
      category: "Fruits & Vegetables",
      tag: "Local",
      shortName: "Bananas",
      price: 60,
      tintA: "#fdf6df",
      tintB: "#f6e7b8",
      image: "img/img8.jpg",
      alt: "Bunch of sweet local bananas",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M14 12c0 18 12 32 30 34 4 .4 8-.2 12-1.8-5 8-15 12-25 10C15 51 6 38 6 22c0-4 3-8 8-10Z"></path>
          <path d="M14 12c0-3 2-5 5-6"></path>
          <path d="M48 44l8-6"></path>
        </svg>
      `
    },
    {
      id: "tomato",
      brand: "Lambunao Fresh",
      name: "Ripe Tomatoes",
      unit: "1 kg",
      category: "Fruits & Vegetables",
      tag: "Ripe",
      shortName: "Tomatoes",
      price: 45,
      tintA: "#fdeae7",
      tintB: "#f7cfc8",
      image: "img/img9.webp",
      alt: "Ripe red tomatoes",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <circle cx="32" cy="36" r="17"></circle>
          <path d="M32 19c-2-5-7-8-12-7 1 4 4 7 8 8"></path>
          <path d="M32 19c2-5 7-8 12-7-1 4-4 7-8 8"></path>
          <path d="M32 19v-7"></path>
        </svg>
      `
    },
    {
      id: "eggs",
      brand: "Lambunao Fresh",
      name: "Farm Eggs",
      unit: "1 dozen",
      category: "Meat & Poultry",
      tag: "Farm eggs",
      shortName: "Farm eggs",
      price: 95,
      tintA: "#fdf7e9",
      tintB: "#f3e8c9",
      image: "img/img10.jpeg",
      alt: "One dozen farm eggs",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M18 14c4 0 7 4 7 9s-3 9-7 9-7-4-7-9 3-9 7-9Z"></path>
          <path d="M34 17c4 0 7 4 7 9s-3 9-7 9-7-4-7-9 3-9 7-9Z"></path>
          <path d="M48 22c4 0 7 4 7 9s-3 9-7 9-7-4-7-9 3-9 7-9Z"></path>
          <path d="M8 48h48"></path>
        </svg>
      `
    },
    {
      id: "cooking-oil",
      brand: "Market Pantry",
      name: "Cooking Oil",
      unit: "1 L bottle",
      category: "Rice & Pantry",
      tag: "Staple",
      shortName: "Cooking oil",
      price: 78,
      tintA: "#f7f2e2",
      tintB: "#eadfbd",
      image: "img/img11.webp",
      alt: "One litre bottle of cooking oil",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M26 8h12v6l4 6v30a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6V20l4-6V8Z"></path>
          <path d="M22 26h20"></path>
          <path d="M32 34c0 4 3 6 3 9a3 3 0 0 1-6 0c0-3 3-5 3-9Z"></path>
        </svg>
      `
    },
    {
      id: "coffee",
      brand: "Lambunao Roast",
      name: "Local Ground Coffee",
      unit: "250 g pack",
      category: "Beverages & Snacks",
      tag: "Local roast",
      shortName: "Coffee",
      price: 120,
      tintA: "#f1e8df",
      tintB: "#ddc9b8",
      image: "img/img12.webp",
      alt: "Pack of locally roasted ground coffee",
      art: `
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M14 28h30v12a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12V28Z"></path>
          <path d="M44 32h4a6 6 0 0 1 0 12h-4"></path>
          <path d="M22 20c0-3 2-4 2-7"></path>
          <path d="M31 20c0-3 2-4 2-7"></path>
          <path d="M40 20c0-3 2-4 2-7"></path>
        </svg>
      `
    }
  ];

  var CART_KEY = "lambumart-cart";
  var byId = {};

  products.forEach(function (product) {
    byId[product.id] = product;
  });

  function formatPrice(value) {
    return "\u20B1" + Number(value).toFixed(2);
  }

  function loadCart() {
    try {
      var saved = window.localStorage.getItem(CART_KEY);
      if (!saved) {
        return [];
      }

      var parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed
        .map(function (item) {
          var product = byId[item.id];
          var quantity = Math.floor(Number(item.quantity));

          if (!product || !isFinite(quantity) || quantity < 1) {
            return null;
          }

          return { id: product.id, quantity: quantity };
        })
        .filter(Boolean);
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      // The pages still work when storage is unavailable.
    }
  }

  function cartCount(cart) {
    return cart.reduce(function (total, item) {
      return total + item.quantity;
    }, 0);
  }

  function findProduct(id) {
    return byId[id] || null;
  }

  window.LambuMart = {
    products: products,
    featured: products.filter(function (product) {
      return product.featured;
    }),
    categories: [
      "Fruits & Vegetables",
      "Fish & Seafood",
      "Meat & Poultry",
      "Rice & Pantry",
      "Beverages & Snacks"
    ],
    formatPrice: formatPrice,
    loadCart: loadCart,
    saveCart: saveCart,
    cartCount: cartCount,
    findProduct: findProduct
  };
})();

/* =================================================================
   ShopVerse — Online Market
   script.js  (Vanilla JS, ES6+)
   ================================================================= */

"use strict";

/* ---------------- Data ---------------- */

const CATEGORIES = [
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "fashion", name: "Fashion", icon: "👗" },
  { id: "home", name: "Home & Kitchen", icon: "🏠" },
  { id: "beauty", name: "Beauty", icon: "💄" },
  { id: "sports", name: "Sports", icon: "⚽" },
  { id: "books", name: "Books", icon: "📚" },
  { id: "groceries", name: "Groceries", icon: "🛒" },
  { id: "more", name: "More", icon: "✨" },
];

/* image helper using free placeholder source (picsum.photos) */
const img = (seed, size = 500) => `https://picsum.photos/seed/${seed}/${size}/${size}`;

const PRODUCTS = [
  { id: 1, title: "Aura Pro Wireless Headphones", category: "electronics", price: 179, oldPrice: 299, rating: 4.8, reviews: 1240, seed: "headphones1", badge: "Best Seller", flash: true, bestSeller: true,
    desc: "Immersive sound with active noise cancellation, 40-hour battery life and plush memory-foam ear cushions for all-day comfort." },
  { id: 2, title: "SmartFit Watch Series 7", category: "electronics", price: 129, oldPrice: 199, rating: 4.6, reviews: 980, seed: "watch1", badge: "-35%", flash: true, bestSeller: true,
    desc: "Track heart rate, sleep and 100+ workouts with a stunning always-on AMOLED display and 7-day battery." },
  { id: 3, title: "Classic Leather Sneakers", category: "fashion", price: 74, oldPrice: 110, rating: 4.5, reviews: 642, seed: "sneaker1", badge: "Trending", bestSeller: true,
    desc: "Premium full-grain leather sneakers with cushioned soles — versatile style that pairs with everything." },
  { id: 4, title: "Minimalist Denim Jacket", category: "fashion", price: 59, oldPrice: 89, rating: 4.4, reviews: 415, seed: "jacket1",
    desc: "A timeless wardrobe staple crafted from soft, durable denim with a modern tailored fit." },
  { id: 5, title: "Ceramic Non-Stick Cookware Set", category: "home", price: 119, oldPrice: 189, rating: 4.7, reviews: 530, seed: "cookware1", badge: "-37%", flash: true,
    desc: "10-piece eco-friendly ceramic cookware set. PFOA-free, scratch-resistant and dishwasher safe." },
  { id: 6, title: "Aromatic Soy Candle Trio", category: "home", price: 34, oldPrice: 49, rating: 4.9, reviews: 312, seed: "candle1", bestSeller: true,
    desc: "Hand-poured natural soy candles in lavender, vanilla and sandalwood. 45-hour burn time each." },
  { id: 7, title: "Radiance Vitamin C Serum", category: "beauty", price: 28, oldPrice: 45, rating: 4.6, reviews: 871, seed: "serum1", badge: "New",
    desc: "Brightening serum with 20% Vitamin C and hyaluronic acid for a visibly glowing, even complexion." },
  { id: 8, title: "Luxe Matte Lipstick Set", category: "beauty", price: 39, oldPrice: 60, rating: 4.5, reviews: 624, seed: "lipstick1", flash: true,
    desc: "Six richly pigmented, long-wearing matte shades that feel weightless and never dry out lips." },
  { id: 9, title: "Pro Yoga Mat (Non-Slip)", category: "sports", price: 42, oldPrice: 70, rating: 4.7, reviews: 489, seed: "yoga1", badge: "-40%",
    desc: "Extra-thick, eco-friendly TPE yoga mat with superior grip and alignment lines for perfect poses." },
  { id: 10, title: "Adjustable Dumbbell 24kg", category: "sports", price: 159, oldPrice: 229, rating: 4.8, reviews: 356, seed: "dumbbell1", bestSeller: true,
    desc: "Space-saving adjustable dumbbell replaces 15 weights — switch resistance with a simple dial." },
  { id: 11, title: "The Art of Focus — Hardcover", category: "books", price: 19, oldPrice: 29, rating: 4.9, reviews: 1502, seed: "book1", badge: "Best Seller", bestSeller: true,
    desc: "A bestselling guide to deep work and productivity in a distracted world. Over 1M copies sold." },
  { id: 12, title: "World Atlas Illustrated Edition", category: "books", price: 32, oldPrice: 48, rating: 4.6, reviews: 287, seed: "book2",
    desc: "A beautifully illustrated hardcover atlas with detailed maps, cultural facts and stunning photography." },
  { id: 13, title: "Organic Coffee Beans 1kg", category: "groceries", price: 24, oldPrice: 32, rating: 4.7, reviews: 743, seed: "coffee1", flash: true,
    desc: "Single-origin, fair-trade arabica beans — medium roast with notes of chocolate and caramel." },
  { id: 14, title: "Cold-Pressed Olive Oil 750ml", category: "groceries", price: 18, oldPrice: 26, rating: 4.5, reviews: 398, seed: "oliveoil1",
    desc: "Extra virgin, cold-pressed olive oil from family-owned groves. Robust, peppery and rich in flavor." },
  { id: 15, title: "4K Action Camera Bundle", category: "electronics", price: 149, oldPrice: 239, rating: 4.4, reviews: 521, seed: "camera1", badge: "-38%", flash: true,
    desc: "Waterproof 4K action camera with image stabilization, plus a full accessory kit for any adventure." },
  { id: 16, title: "Cozy Knit Throw Blanket", category: "home", price: 45, oldPrice: 68, rating: 4.8, reviews: 410, seed: "blanket1",
    desc: "Ultra-soft chunky knit throw made from breathable recycled fibers — the perfect cozy companion." },
  { id: 17, title: "Designer Sunglasses UV400", category: "fashion", price: 49, oldPrice: 85, rating: 4.3, reviews: 268, seed: "sunglasses1", badge: "Trending",
    desc: "Polarized UV400 lenses in a lightweight acetate frame that blends timeless style with full protection." },
  { id: 18, title: "Smart LED Desk Lamp", category: "electronics", price: 39, oldPrice: 59, rating: 4.6, reviews: 612, seed: "lamp1",
    desc: "Touch-control desk lamp with adjustable color temperature, brightness memory and USB charging port." },
];

/* Customer reviews */
const REVIEWS = [
  { name: "Sophie Bennett", role: "Verified Buyer", rating: 5, seed: "av1", text: "Absolutely love shopping here! Fast delivery, the products feel premium, and the prices beat everywhere else I checked." },
  { name: "Marcus Lee", role: "Premium Member", rating: 5, seed: "av2", text: "The flash sales are incredible. I scored a pair of headphones at 40% off and the quality is outstanding." },
  { name: "Aisha Rahman", role: "Verified Buyer", rating: 4, seed: "av3", text: "Beautiful, clean interface that makes finding what I need effortless. Customer support was super responsive too." },
  { name: "Diego Martinez", role: "Verified Buyer", rating: 5, seed: "av4", text: "Returns were painless and the wishlist feature helps me keep track of everything I want. Highly recommend ShopVerse!" },
];

/* ---------------- State (with localStorage persistence) ---------------- */

const store = {
  cart: load("sv_cart", []),       // [{ id, qty }]
  wishlist: load("sv_wishlist", []) // [id]
};

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save() {
  localStorage.setItem("sv_cart", JSON.stringify(store.cart));
  localStorage.setItem("sv_wishlist", JSON.stringify(store.wishlist));
}

let activeCategory = "all";
let activeSort = "default";
let searchTerm = "";

/* ---------------- Helpers ---------------- */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const money = (n) => `$${n.toFixed(2)}`;
const getProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const discount = (p) => Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);

function starsHtml(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let s = "★".repeat(full) + (half ? "⯨" : "");
  s = s.padEnd(5, "☆").slice(0, 5);
  return s;
}

/* ---------------- Product Card Template ---------------- */

function productCardHtml(p) {
  const inWish = store.wishlist.includes(p.id);
  const badge = p.badge ? `<span class="product-card__badge">${p.badge}</span>` : `<span class="product-card__badge">-${discount(p)}%</span>`;
  return `
    <article class="product-card reveal" data-id="${p.id}">
      <div class="product-card__media">
        ${badge}
        <div class="product-card__actions">
          <button class="product-card__act js-wish ${inWish ? "active" : ""}" data-id="${p.id}" aria-label="Add to wishlist" title="Wishlist">❤</button>
          <button class="product-card__act js-quick" data-id="${p.id}" aria-label="Quick view" title="Quick view">👁</button>
        </div>
        <img src="${img(p.seed)}" alt="${p.title}" loading="lazy" />
        <button class="product-card__quick js-quick" data-id="${p.id}">Quick View</button>
      </div>
      <div class="product-card__body">
        <span class="product-card__cat">${categoryName(p.category)}</span>
        <h3 class="product-card__title">${p.title}</h3>
        <div class="stars" aria-label="Rated ${p.rating} out of 5">${starsHtml(p.rating)} <small>(${p.reviews})</small></div>
        <div class="product-card__price">
          <span class="price__now">${money(p.price)}</span>
          <span class="price__old">${money(p.oldPrice)}</span>
        </div>
        <button class="product-card__add js-add" data-id="${p.id}">🛒 Add to Cart</button>
      </div>
    </article>`;
}

function categoryName(id) {
  return (CATEGORIES.find((c) => c.id === id) || {}).name || id;
}

/* ---------------- Render: Categories ---------------- */

function renderCategories() {
  const grid = $("#categoryGrid");
  grid.innerHTML = CATEGORIES.map((c) => `
    <div class="category-card reveal js-cat" data-cat="${c.id === "more" ? "all" : c.id}">
      <div class="category-card__icon">${c.icon}</div>
      <span class="category-card__name">${c.name}</span>
    </div>`).join("");

  // Dropdown (desktop)
  const menu = $("#catDropdownMenu");
  menu.innerHTML = `<li class="js-cat" data-cat="all" role="menuitem">✨ All Products</li>` +
    CATEGORIES.filter((c) => c.id !== "more").map((c) =>
      `<li class="js-cat" data-cat="${c.id}" role="menuitem">${c.icon} ${c.name}</li>`).join("");

  // Filter chips
  const chips = $("#categoryChips");
  chips.innerHTML = `<button class="chip active js-chip" data-cat="all">All</button>` +
    CATEGORIES.filter((c) => c.id !== "more").map((c) =>
      `<button class="chip js-chip" data-cat="${c.id}">${c.name}</button>`).join("");
}

/* ---------------- Render: Products (with filter + sort + search) ---------------- */

function getVisibleProducts() {
  let list = [...PRODUCTS];

  if (activeCategory !== "all") {
    list = list.filter((p) => p.category === activeCategory);
  }
  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    list = list.filter((p) =>
      p.title.toLowerCase().includes(q) ||
      categoryName(p.category).toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
    );
  }
  switch (activeSort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "rating-desc": list.sort((a, b) => b.rating - a.rating); break;
  }
  return list;
}

function renderProducts() {
  const grid = $("#productGrid");
  const list = getVisibleProducts();
  const empty = $("#emptyState");
  const info = $("#resultsInfo");

  grid.innerHTML = list.map(productCardHtml).join("");
  empty.hidden = list.length !== 0;

  const catLabel = activeCategory === "all" ? "all products" : categoryName(activeCategory);
  info.textContent = searchTerm
    ? `${list.length} result(s) for “${searchTerm}”`
    : `Showing ${list.length} of ${catLabel}`;

  observeReveals(grid);
}

function renderFlash() {
  $("#flashGrid").innerHTML = PRODUCTS.filter((p) => p.flash).map(productCardHtml).join("");
  observeReveals($("#flashGrid"));
}

function renderBestSellers() {
  $("#bestSellerGrid").innerHTML = PRODUCTS.filter((p) => p.bestSeller).map(productCardHtml).join("");
  observeReveals($("#bestSellerGrid"));
}

function renderReviews() {
  $("#reviewsGrid").innerHTML = REVIEWS.map((r) => `
    <article class="review-card reveal">
      <div class="review-card__quote">&ldquo;</div>
      <p class="review-card__text">${r.text}</p>
      <div class="review-card__top" style="margin-top:1rem;margin-bottom:0;">
        <img class="review-card__avatar" src="${img(r.seed, 100)}" alt="${r.name}" loading="lazy" />
        <div>
          <div class="review-card__name">${r.name}</div>
          <div class="review-card__role">${r.role}</div>
          <div class="stars">${starsHtml(r.rating)}</div>
        </div>
      </div>
    </article>`).join("");
  observeReveals($("#reviewsGrid"));
}

/* ---------------- Cart ---------------- */

function addToCart(id, qty = 1) {
  const item = store.cart.find((i) => i.id === id);
  if (item) item.qty += qty;
  else store.cart.push({ id, qty });
  save();
  updateCartUI();
  const p = getProduct(id);
  toast(`${p.title} added to cart`, "success");
}

function removeFromCart(id) {
  store.cart = store.cart.filter((i) => i.id !== id);
  save();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = store.cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { save(); updateCartUI(); }
}

function cartTotal() {
  return store.cart.reduce((sum, i) => sum + getProduct(i.id).price * i.qty, 0);
}
function cartCount() {
  return store.cart.reduce((sum, i) => sum + i.qty, 0);
}

function updateCartUI() {
  // badge
  const count = cartCount();
  const badge = $("#cartCount");
  badge.textContent = count;
  badge.classList.toggle("show", count > 0);

  // drawer body
  const body = $("#cartItems");
  if (!store.cart.length) {
    body.innerHTML = `<div class="drawer__empty"><span>🛒</span>Your cart is empty.<br/>Start adding some products!</div>`;
  } else {
    body.innerHTML = store.cart.map((i) => {
      const p = getProduct(i.id);
      return `
        <div class="cart-item" data-id="${p.id}">
          <img class="cart-item__img" src="${img(p.seed, 160)}" alt="${p.title}" />
          <div class="cart-item__info">
            <span class="cart-item__title">${p.title}</span>
            <span class="cart-item__price">${money(p.price)}</span>
            <div class="qty">
              <button class="js-minus" data-id="${p.id}" aria-label="Decrease">−</button>
              <span>${i.qty}</span>
              <button class="js-plus" data-id="${p.id}" aria-label="Increase">+</button>
            </div>
          </div>
          <button class="cart-item__remove js-remove" data-id="${p.id}">Remove</button>
        </div>`;
    }).join("");
  }
  $("#cartTotal").textContent = money(cartTotal());
}

/* ---------------- Wishlist ---------------- */

function toggleWishlist(id) {
  const idx = store.wishlist.indexOf(id);
  const p = getProduct(id);
  if (idx > -1) {
    store.wishlist.splice(idx, 1);
    toast(`${p.title} removed from wishlist`, "info");
  } else {
    store.wishlist.push(id);
    toast(`${p.title} added to wishlist`, "success");
  }
  save();
  updateWishlistUI();
  syncWishButtons();
}

function updateWishlistUI() {
  const badge = $("#wishlistCount");
  badge.textContent = store.wishlist.length;
  badge.classList.toggle("show", store.wishlist.length > 0);

  const body = $("#wishlistItems");
  if (!store.wishlist.length) {
    body.innerHTML = `<div class="drawer__empty"><span>❤️</span>Your wishlist is empty.<br/>Tap the heart on any product!</div>`;
    return;
  }
  body.innerHTML = store.wishlist.map((id) => {
    const p = getProduct(id);
    return `
      <div class="cart-item" data-id="${p.id}">
        <img class="cart-item__img" src="${img(p.seed, 160)}" alt="${p.title}" />
        <div class="cart-item__info">
          <span class="cart-item__title">${p.title}</span>
          <span class="cart-item__price">${money(p.price)}</span>
          <button class="btn btn--primary js-add" data-id="${p.id}" style="padding:0.4rem 0.9rem;font-size:0.82rem;width:fit-content;">Add to Cart</button>
        </div>
        <button class="cart-item__remove js-wish-remove" data-id="${p.id}">Remove</button>
      </div>`;
  }).join("");
}

function syncWishButtons() {
  $$(".js-wish").forEach((btn) => {
    btn.classList.toggle("active", store.wishlist.includes(Number(btn.dataset.id)));
  });
}

/* ---------------- Quick View Modal ---------------- */

function openModal(id) {
  const p = getProduct(id);
  if (!p) return;
  const inWish = store.wishlist.includes(p.id);

  // build a small gallery from picsum variations
  const gallery = [p.seed, `${p.seed}b`, `${p.seed}c`, `${p.seed}d`];

  $("#modalContent").innerHTML = `
    <div class="modal__gallery">
      <div class="gallery__main"><img id="galleryMain" src="${img(gallery[0], 700)}" alt="${p.title}" /></div>
      <div class="gallery__thumbs">
        ${gallery.map((g, i) => `
          <div class="gallery__thumb js-thumb ${i === 0 ? "active" : ""}" data-src="${img(g, 700)}">
            <img src="${img(g, 160)}" alt="thumbnail ${i + 1}" />
          </div>`).join("")}
      </div>
    </div>
    <div class="modal__info">
      <span class="product-card__cat">${categoryName(p.category)}</span>
      <h2>${p.title}</h2>
      <div class="stars">${starsHtml(p.rating)} <small>${p.rating} · ${p.reviews} reviews</small></div>
      <div class="modal__price">
        <span class="price__now">${money(p.price)}</span>
        <span class="price__old">${money(p.oldPrice)}</span>
        <span class="product-card__badge" style="position:static;">-${discount(p)}%</span>
      </div>
      <p class="modal__desc">${p.desc}</p>
      <div class="modal__meta">
        <span>🚚 <strong>Free</strong> delivery</span>
        <span>↩️ <strong>30-day</strong> returns</span>
        <span>✅ <strong>In stock</strong></span>
      </div>
      <div class="modal__buy">
        <div class="qty qty--lg">
          <button id="modalMinus" aria-label="Decrease">−</button>
          <span id="modalQty">1</span>
          <button id="modalPlus" aria-label="Increase">+</button>
        </div>
        <button class="btn btn--primary btn--lg" id="modalAdd">🛒 Add to Cart</button>
        <button class="product-card__act js-wish ${inWish ? "active" : ""}" data-id="${p.id}" aria-label="Wishlist" style="width:48px;height:48px;">❤</button>
      </div>
    </div>`;

  // gallery thumbnail switching
  $$(".js-thumb").forEach((t) => t.addEventListener("click", () => {
    $$(".js-thumb").forEach((x) => x.classList.remove("active"));
    t.classList.add("active");
    $("#galleryMain").src = t.dataset.src;
  }));

  // quantity in modal
  let qty = 1;
  $("#modalMinus").addEventListener("click", () => { qty = Math.max(1, qty - 1); $("#modalQty").textContent = qty; });
  $("#modalPlus").addEventListener("click", () => { qty++; $("#modalQty").textContent = qty; });
  $("#modalAdd").addEventListener("click", () => { addToCart(p.id, qty); closeModal(); });

  const modal = $("#productModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = $("#productModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------------- Drawers / Overlay ---------------- */

function openDrawer(sel) {
  $(sel).classList.add("open");
  $(sel).setAttribute("aria-hidden", "false");
  showOverlay();
}
function closeDrawers() {
  $$(".drawer").forEach((d) => { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); });
  closeMobileMenu();
  hideOverlay();
}
function showOverlay() {
  const o = $("#overlay");
  o.hidden = false;
  requestAnimationFrame(() => o.classList.add("show"));
}
function hideOverlay() {
  const o = $("#overlay");
  o.classList.remove("show");
  setTimeout(() => (o.hidden = true), 300);
}

/* ---------------- Mobile menu ---------------- */

function buildMobileMenu() {
  const links = [
    { href: "#home", label: "🏠 Home" },
    { href: "#categories", label: "🗂️ Categories" },
    { href: "#flash", label: "⚡ Flash Sale" },
    { href: "#products", label: "🛍️ Products" },
    { href: "#bestsellers", label: "🔥 Best Sellers" },
    { href: "#reviews", label: "⭐ Reviews" },
    { href: "#contact", label: "✉️ Contact" },
  ];
  $("#mobileMenuNav").innerHTML = links.map((l) => `<a href="${l.href}" class="js-mobile-link">${l.label}</a>`).join("");
}
function openMobileMenu() {
  $("#mobileMenu").classList.add("open");
  $("#mobileMenu").setAttribute("aria-hidden", "false");
  $("#hamburger").setAttribute("aria-expanded", "true");
  showOverlay();
}
function closeMobileMenu() {
  $("#mobileMenu").classList.remove("open");
  $("#mobileMenu").setAttribute("aria-hidden", "true");
  $("#hamburger").setAttribute("aria-expanded", "false");
}

/* ---------------- Toasts ---------------- */

let toastId = 0;
function toast(message, type = "info") {
  const icons = { success: "✓", info: "ℹ", warn: "!" };
  const el = document.createElement("div");
  el.className = `toast toast--${type}`;
  el.innerHTML = `<span class="toast__icon">${icons[type] || "ℹ"}</span><span>${message}</span>`;
  $("#toasts").appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  const id = ++toastId;
  el.dataset.id = id;
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 300);
  }, 2600);
}

/* ---------------- Flash Sale Countdown ---------------- */

function startCountdown() {
  // Counts down to the end of the current day, then loops to next day.
  function tick() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    let diff = Math.floor((end - now) / 1000);
    if (diff < 0) diff = 0;
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    $("#cd-hours").textContent = h;
    $("#cd-mins").textContent = m;
    $("#cd-secs").textContent = s;
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------------- Theme (Dark Mode) ---------------- */

function initTheme() {
  const saved = localStorage.getItem("sv_theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  applyTheme(theme);
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sv_theme", theme);
  $(".icon-theme").textContent = theme === "dark" ? "☀️" : "🌙";
}
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
}

/* ---------------- Scroll Reveal (Fade-in on scroll) ---------------- */

let revealObserver;
function initRevealObserver() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
}
function observeReveals(ctx = document) {
  $$(".reveal:not(.visible)", ctx).forEach((el) => revealObserver.observe(el));
}

/* ---------------- Search ---------------- */

function applySearch(term) {
  searchTerm = (term || "").trim();
  // sync the various search inputs
  $("#searchInput").value = searchTerm;
  $("#searchInputMobile").value = searchTerm;
  $("#heroSearchInput").value = searchTerm;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

/* ---------------- Category filter ---------------- */

function setCategory(cat) {
  activeCategory = cat;
  // sync chips
  $$(".js-chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
  renderProducts();
}

/* ---------------- Event Delegation ---------------- */

function bindGlobalEvents() {
  // Delegated clicks for dynamic product buttons
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".js-add");
    const wishBtn = e.target.closest(".js-wish");
    const quickBtn = e.target.closest(".js-quick");
    const catBtn = e.target.closest(".js-cat");
    const chipBtn = e.target.closest(".js-chip");

    if (addBtn) { addToCart(Number(addBtn.dataset.id)); return; }
    if (wishBtn) { toggleWishlist(Number(wishBtn.dataset.id)); return; }
    if (quickBtn) { openModal(Number(quickBtn.dataset.id)); return; }
    if (chipBtn) { setCategory(chipBtn.dataset.cat); return; }
    if (catBtn) {
      setCategory(catBtn.dataset.cat);
      closeDrawers();
      $("#catDropdown").classList.remove("open");
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
      return;
    }

    // cart qty / remove
    const minus = e.target.closest(".js-minus");
    const plus = e.target.closest(".js-plus");
    const remove = e.target.closest(".js-remove");
    const wishRemove = e.target.closest(".js-wish-remove");
    if (minus) return changeQty(Number(minus.dataset.id), -1);
    if (plus) return changeQty(Number(plus.dataset.id), 1);
    if (remove) return removeFromCart(Number(remove.dataset.id));
    if (wishRemove) return toggleWishlist(Number(wishRemove.dataset.id));
  });

  // Sorting
  $("#sortSelect").addEventListener("change", (e) => { activeSort = e.target.value; renderProducts(); });

  // Search forms
  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); applySearch($("#searchInput").value); });
  $("#searchFormMobile").addEventListener("submit", (e) => { e.preventDefault(); applySearch($("#searchInputMobile").value); });
  $("#heroSearchForm").addEventListener("submit", (e) => { e.preventDefault(); applySearch($("#heroSearchInput").value); });
  // live search (debounced)
  $("#searchInput").addEventListener("input", debounce((e) => { searchTerm = e.target.value.trim(); renderProducts(); }, 250));

  // Categories dropdown toggle
  const catDd = $("#catDropdown");
  $("#catDropdownBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    catDd.classList.toggle("open");
    $("#catDropdownBtn").setAttribute("aria-expanded", catDd.classList.contains("open"));
  });
  document.addEventListener("click", (e) => {
    if (!catDd.contains(e.target)) catDd.classList.remove("open");
  });

  // Drawers
  $("#cartBtn").addEventListener("click", () => openDrawer("#cartDrawer"));
  $("#cartClose").addEventListener("click", closeDrawers);
  $("#wishlistBtn").addEventListener("click", () => openDrawer("#wishlistDrawer"));
  $("#wishlistClose").addEventListener("click", closeDrawers);
  $("#overlay").addEventListener("click", closeDrawers);
  $("#checkoutBtn").addEventListener("click", () => {
    if (!store.cart.length) return toast("Your cart is empty", "warn");
    toast("🎉 Order placed! Thank you for shopping.", "success");
    store.cart = []; save(); updateCartUI(); closeDrawers();
  });

  // Mobile menu
  $("#hamburger").addEventListener("click", openMobileMenu);
  $("#mobileMenuClose").addEventListener("click", closeDrawers);
  document.addEventListener("click", (e) => {
    if (e.target.closest(".js-mobile-link")) closeDrawers();
  });

  // Modal close
  $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));

  // Theme
  $("#themeToggle").addEventListener("click", toggleTheme);

  // Newsletter
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#newsletterEmail").value.trim();
    if (email) { toast(`Subscribed with ${email}. Use code VERSE15!`, "success"); $("#newsletterEmail").value = ""; }
  });

  // Escape key closes overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closeDrawers(); }
  });

  // Header shadow + back-to-top on scroll
  const header = $("#header");
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
    toTop.hidden = false;
    toTop.classList.toggle("show", window.scrollY > 500);
  });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------- Utility: debounce ---------------- */

function debounce(fn, wait) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
}

/* ---------------- Init ---------------- */

function init() {
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  initRevealObserver();

  renderCategories();
  renderProducts();
  renderFlash();
  renderBestSellers();
  renderReviews();
  buildMobileMenu();

  updateCartUI();
  updateWishlistUI();
  syncWishButtons();

  bindGlobalEvents();
  startCountdown();
  observeReveals();

  // Hide loader once everything is ready
  window.addEventListener("load", () => {
    setTimeout(() => $("#loader").classList.add("hidden"), 400);
  });
  // Fallback in case load already fired
  setTimeout(() => $("#loader").classList.add("hidden"), 1500);
}

document.addEventListener("DOMContentLoaded", init);

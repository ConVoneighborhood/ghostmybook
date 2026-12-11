/* GhostMyBook — shared site script (frontend only; no backend yet) */
(function () {
  "use strict";

  var NAV = [
    ["index.html", "Home", "home"],
    ["write.html", "Write With Us", "write"],
    ["bookstore.html", "Bookstore", "store"],
    ["reading-room.html", "Reading Room", "read"],
    ["publish.html", "Publish", "publish"],
    ["about.html", "About", "about"]
  ];

  /* ---------- Storage (safe) ---------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* storage unavailable */ }
  }

  /* ---------- Header & footer ---------- */
  function buildHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var page = document.body.getAttribute("data-page");
    var links = NAV.map(function (n) {
      return '<a href="' + n[0] + '"' + (n[2] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>";
    }).join("");
    el.innerHTML =
      '<div class="topbar"><div class="wrap">' +
        "<span>A department of ConVo Neighborhood</span>" +
        '<a href="consultation.html">Book a 55-minute consultation →</a>' +
      "</div></div>" +
      '<header class="site-header"><div class="wrap header-row">' +
        '<a class="logo" href="index.html"><img class="logo-mark" src="images/logo.png" alt="" width="560" height="346"><span>Ghost<em>My</em>Book<small>Writers · Publishers · Booksellers</small></span></a>' +
        '<nav class="nav-links" id="nav-links" aria-label="Main">' + links + "</nav>" +
        '<div class="header-actions">' +
          '<button class="satchel" data-open-cart aria-label="Open satchel">Satchel <span class="cart-count">0</span></button>' +
          '<a class="btn red sm" href="consultation.html">Book a Consultation</a>' +
          '<button class="menu-btn" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">☰</button>' +
        "</div>" +
      "</div></header>";
    var btn = el.querySelector(".menu-btn");
    var nl = el.querySelector(".nav-links");
    btn.addEventListener("click", function () {
      var open = nl.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "×" : "☰";
    });
  }

  function buildFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    var year = new Date().getFullYear();
    el.innerHTML =
      '<footer><div class="wrap">' +
        '<div class="foot-grid">' +
          "<div>" +
            '<img class="foot-logo" src="images/logo.png" alt="GhostMyBook logo: a hand writing in an open book with a quill" width="560" height="346">' +
            '<div class="foot-brand">Ghost<em>My</em>Book</div>' +
            '<p class="small" style="max-width:36ch">We write for people with a story to tell, then publish and sell books from authors everywhere. A department of ConVo Neighborhood.</p>' +
          "</div>" +
          "<div><h4>Write</h4><ul>" +
            '<li><a href="write.html#services">Services</a></li>' +
            '<li><a href="write.html#packages">Packages</a></li>' +
            '<li><a href="write.html#process">How it works</a></li>' +
            '<li><a href="consultation.html">Book a consultation</a></li>' +
          "</ul></div>" +
          "<div><h4>Books</h4><ul>" +
            '<li><a href="bookstore.html">Bookstore</a></li>' +
            '<li><a href="reading-room.html">Reading Room</a></li>' +
            '<li><a href="publish.html">Publish your book</a></li>' +
            '<li><a href="publish.html#authors">For authors</a></li>' +
          "</ul></div>" +
          "<div><h4>The House</h4><ul>" +
            '<li><a href="about.html">About us</a></li>' +
            '<li><a href="about.html#rights">Confidentiality &amp; rights</a></li>' +
            '<li><a href="about.html#faq">Questions</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="colophon"><span>© ' + year + " GhostMyBook · A department of ConVo Neighborhood</span><span>Old-world craft, made for the modern author</span></div>" +
      "</div></footer>";
  }

  /* ---------- Satchel (cart) ---------- */
  var cart = load("gmb_cart", []);

  function money(n) { return "$" + n.toFixed(2); }

  function updateCount() {
    var count = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    document.querySelectorAll(".cart-count").forEach(function (c) { c.textContent = count; });
  }

  function buildDrawer() {
    var d = document.createElement("aside");
    d.className = "drawer";
    d.setAttribute("aria-label", "Your satchel");
    d.innerHTML =
      '<button class="modal-close" data-close-cart aria-label="Close">×</button>' +
      '<span class="eyebrow">Your Satchel</span><h2>Books chosen</h2>' +
      '<div class="drawer-lines"></div>' +
      '<p class="drawer-total" style="font-family:var(--display);font-size:24px;font-weight:700;margin:18px 0"></p>' +
      '<button class="btn red" style="width:100%" data-checkout>Proceed to Checkout</button>' +
      '<p class="small muted center" style="margin-top:12px">Checkout opens when the bookstore goes live.</p>';
    document.body.appendChild(d);
    return d;
  }

  function renderCart(drawer) {
    var lines = drawer.querySelector(".drawer-lines");
    if (!cart.length) {
      lines.innerHTML = '<p class="muted">Your satchel is empty. <a href="bookstore.html">Browse the shelves.</a></p>';
      drawer.querySelector(".drawer-total").textContent = "";
      return;
    }
    lines.innerHTML = cart.map(function (i, idx) {
      return '<div class="line"><div><strong>' + i.title + '</strong><br><span class="small muted">' + i.format + " × " + i.qty + '</span><br><button class="remove" data-remove="' + idx + '">Remove</button></div></div>';
    }).join("");
    drawer.querySelector(".drawer-total").textContent = "";
  }

  function addToCart(item) {
    var found = cart.find(function (i) { return i.id === item.id && i.format === item.format; });
    if (found) found.qty += 1; else cart.push(Object.assign({ qty: 1 }, item));
    save("gmb_cart", cart);
    updateCount();
  }
  window.GMB = { addToCart: addToCart, money: money };

  function initCart() {
    var drawer = buildDrawer();
    updateCount();
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-open-cart]")) { e.preventDefault(); renderCart(drawer); drawer.classList.add("open"); }
      if (e.target.closest("[data-close-cart]")) drawer.classList.remove("open");
      var rm = e.target.closest("[data-remove]");
      if (rm) { cart.splice(+rm.getAttribute("data-remove"), 1); save("gmb_cart", cart); updateCount(); renderCart(drawer); }
      if (e.target.closest("[data-checkout]")) {
        e.target.closest("[data-checkout]").textContent = "Checkout Coming Soon";
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") drawer.classList.remove("open"); });
  }

  /* ---------- Consultation form ---------- */
  function initConsultation() {
    var form = document.getElementById("consult-form");
    if (!form) return;
    var params = new URLSearchParams(location.search);
    var pkg = params.get("package");
    if (pkg) {
      var r = form.querySelector('input[name="size"][value="' + pkg + '"]');
      if (r) r.checked = true;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().split(" ")[0];
      form.style.display = "none";
      var c = document.getElementById("consult-confirm");
      c.querySelector("[data-name]").textContent = name || "friend";
      c.classList.add("show");
      c.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- Generic "coming soon" forms ---------- */
  function initSoonForms() {
    document.querySelectorAll("form[data-soon]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!f.reportValidity()) return;
        var msg = f.querySelector(".soon-msg");
        if (msg) msg.style.display = "block";
        f.querySelectorAll("input,textarea,select,button").forEach(function (x) { x.disabled = true; });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildFooter();
    initCart();
    initConsultation();
    initSoonForms();
  });
})();

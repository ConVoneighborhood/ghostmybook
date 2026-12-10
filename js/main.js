/* GhostMyBook — shared site script (frontend only; no backend yet) */
(function () {
  "use strict";

  var NAV = [
    ["index.html", "Home", "home"],
    ["services.html", "Services", "services"],
    ["packages.html", "Packages", "packages"],
    ["how-it-works.html", "How It Works", "how"],
    ["bookstore.html", "The Bookstore", "store"],
    ["publish.html", "Publish With Us", "publish"],
    ["rights.html", "Rights & Privacy", "rights"],
    ["faq.html", "FAQ", "faq"]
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
    var links = NAV.map(function (n, i) {
      return (i ? '<span class="sep" aria-hidden="true">✦</span>' : "") +
        '<a href="' + n[0] + '"' + (n[2] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>";
    }).join("");
    el.innerHTML =
      '<div class="topbar"><div class="wrap">' +
        "<span>A Department of ConVo Neighborhood</span>" +
        '<span>Writing · Publishing · Bookselling</span>' +
        '<a href="consultation.html">Book a 55-Minute Consultation →</a>' +
      "</div></div>" +
      '<header class="masthead"><div class="wrap">' +
        '<div class="est">— Established in the Year MMXXVI —</div>' +
        '<a class="brand" href="index.html">Ghost<em>My</em>Book</a>' +
        '<p class="motto">“You bring the story. We put it into words, and prepare it for the world.”</p>' +
      "</div></header>" +
      '<hr class="double-rule">' +
      '<nav class="nav" aria-label="Main"><div class="wrap">' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="nav-links">☰ Contents</button>' +
        '<div class="nav-links" id="nav-links" style="display:contents">' + links +
          '<a href="#" class="cart-link" data-open-cart>Satchel<span class="cart-count">0</span></a>' +
        "</div>" +
      "</div></nav>" +
      '<hr class="single-rule">';

    var toggle = el.querySelector(".nav-toggle");
    var nl = el.querySelector(".nav-links");
    function syncNav() { nl.style.display = window.innerWidth <= 860 ? "" : "contents"; }
    syncNav();
    window.addEventListener("resize", syncNav);
    toggle.addEventListener("click", function () {
      var open = nl.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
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
            '<div class="foot-brand">Ghost<em>My</em>Book</div>' +
            '<p class="small">A ghostwriting, publishing and bookselling house of ConVo Neighborhood. We write for those with a story to tell, and we publish and sell the works of authors from every walk of life.</p>' +
          "</div>" +
          "<div><h4>The House</h4><ul>" +
            '<li><a href="services.html">Services</a></li>' +
            '<li><a href="packages.html">Packages &amp; Prices</a></li>' +
            '<li><a href="how-it-works.html">How It Works</a></li>' +
            '<li><a href="consultation.html">Book a Consultation</a></li>' +
          "</ul></div>" +
          "<div><h4>The Bookstore</h4><ul>" +
            '<li><a href="bookstore.html">Browse Books</a></li>' +
            '<li><a href="publish.html">Publish Your Book</a></li>' +
            '<li><a href="publish.html#royalties">Author Royalties</a></li>' +
          "</ul></div>" +
          "<div><h4>Fine Print</h4><ul>" +
            '<li><a href="rights.html">Confidentiality &amp; Rights</a></li>' +
            '<li><a href="faq.html">Questions Answered</a></li>' +
            '<li><a href="faq.html#payments">Deposits &amp; Payments</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="colophon">Set in Playfair, Old Standard &amp; Fell types · © ' + year + " GhostMyBook, a department of ConVo Neighborhood · All rights reserved</div>" +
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
      '<span class="kicker">Your Satchel</span><h2>Books Chosen</h2>' +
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
      return '<div class="line"><div><strong>' + i.title + '</strong><br><span class="small muted">' + i.format + " × " + i.qty + '</span><br><button class="remove" data-remove="' + idx + '">Remove</button></div><div>' + money(i.price * i.qty) + "</div></div>";
    }).join("");
    var total = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    drawer.querySelector(".drawer-total").textContent = "Total: " + money(total);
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

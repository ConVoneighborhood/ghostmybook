/* GhostMyBook — Bookstore (sample listings until the catalogue backend is built) */
(function () {
  "use strict";

  var BOOKS = [
    { id: "b01", title: "The Lamplighter's Daughter", author: "Eleanor Whitcombe", genre: "Fiction", price: 14.99, ebook: 6.99, pages: 312, rating: 5, color: "#5a1414", year: 2026,
      blurb: "In a gaslit harbour town, a young woman inherits her father's lamp route and the secrets each lit window keeps." },
    { id: "b02", title: "Letters From the Delta", author: "Josiah Peterkin", genre: "Memoir", price: 16.50, ebook: 7.99, pages: 248, rating: 5, color: "#33432f", year: 2026,
      blurb: "A grandson gathers a family's century of letters, recipes and photographs into one remembered life." },
    { id: "b03", title: "The Merchant's Ledger", author: "Adaeze Okonkwo", genre: "Business", price: 21.00, ebook: 9.99, pages: 204, rating: 4, color: "#1f3346", year: 2026,
      blurb: "Plain counsel on bookkeeping, pricing and patience for the small-business owner, drawn from twenty years of trade." },
    { id: "b04", title: "Sunday Suppers at Grandmother's Table", author: "Hattie Mae Collins", genre: "Cookbook", price: 24.00, ebook: 10.99, pages: 186, rating: 5, color: "#6b3e17", year: 2026,
      blurb: "Eighty-two family recipes, each with the story of the kitchen and the hands that made it." },
    { id: "b05", title: "Pip and the Paper Moon", author: "Clara Ashby", genre: "Children's", price: 11.99, ebook: 4.99, pages: 40, rating: 5, color: "#2c4a52", year: 2026,
      blurb: "A small mouse builds a moon from newspaper so her baby brother will never be afraid of the dark." },
    { id: "b06", title: "Iron Rails West", author: "Thaddeus Grier", genre: "History", price: 19.99, ebook: 8.99, pages: 356, rating: 4, color: "#3d2b1f", year: 2026,
      blurb: "The men and women who laid track across a continent, told through diaries, payrolls and telegrams." },
    { id: "b07", title: "Verses for a Quiet Hour", author: "Imogen Fairleigh", genre: "Poetry", price: 12.50, ebook: 5.49, pages: 96, rating: 4, color: "#4b2a4a", year: 2026,
      blurb: "Sixty short poems on mornings, mourning, and the ordinary grace of tending a garden." },
    { id: "b08", title: "Rise Before the Rooster", author: "Kofi Daniels", genre: "Self-Help", price: 15.00, ebook: 6.99, pages: 172, rating: 5, color: "#7a4a12", year: 2026,
      blurb: "A working person's guide to building a side venture in the early hours, one disciplined morning at a time." },
    { id: "b09", title: "The Clockmaker's Wager", author: "Bartholomew Finch", genre: "Fiction", price: 15.99, ebook: 6.99, pages: 288, rating: 4, color: "#24324a", year: 2026,
      blurb: "A Victorian clockmaker bets his shop that he can build a timepiece that never loses a second." },
    { id: "b10", title: "Founders' Handbook", author: "Harriet Bellamy", genre: "Business", price: 18.00, ebook: 8.49, pages: 160, rating: 5, color: "#1c3a2e", year: 2026,
      blurb: "From business plan to first customer: the practical steps every new founder should take, in order." },
    { id: "b11", title: "A Life in Twelve Rooms", author: "Margaret Ellison-Hart", genre: "Memoir", price: 17.50, ebook: 7.49, pages: 264, rating: 5, color: "#5e2a2a", year: 2026,
      blurb: "Every house she ever lived in, and the person she was in each one." },
    { id: "b12", title: "The Little Lighthouse", author: "Samuel Ojo", genre: "Children's", price: 10.99, ebook: 4.49, pages: 32, rating: 4, color: "#21465a", year: 2026,
      blurb: "The smallest lighthouse on the coast learns that a small light can still guide a ship home." }
  ];

  window.GMB_BOOKS = BOOKS;
  var shelf = document.getElementById("shelf");
  if (!shelf) return;
  var q = document.getElementById("f-search");
  var g = document.getElementById("f-genre");
  var s = document.getElementById("f-sort");
  var countEl = document.getElementById("result-count");
  var modal = document.getElementById("book-modal");
  var box = modal.querySelector(".modal-box");
  var lastFocus = null;

  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function stars(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }

  function cover(b, tag) {
    return "<" + tag + ' class="book-cover" style="--c:' + b.color + '"' + (tag === "button" ? ' data-book="' + b.id + '" aria-label="View ' + esc(b.title) + '"' : "") + ">" +
      '<span class="bc-orn" aria-hidden="true">❧</span>' +
      '<span class="bc-title">' + esc(b.title) + "</span>" +
      '<span class="bc-author">' + esc(b.author) + "</span>" +
      "</" + tag + ">";
  }

  function render() {
    var term = (q.value || "").toLowerCase().trim();
    var genre = g.value;
    var list = BOOKS.filter(function (b) {
      return (!genre || b.genre === genre) &&
        (!term || (b.title + " " + b.author + " " + b.genre).toLowerCase().indexOf(term) > -1);
    });
    var sort = s.value;
    list.sort(function (a, b) {
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.rating - a.rating;
    });
    countEl.textContent = list.length + (list.length === 1 ? " volume" : " volumes") + " on the shelf";
    shelf.innerHTML = list.length ? list.map(function (b) {
      return '<article class="book">' + cover(b, "button") +
        '<div class="book-info"><div class="t">' + esc(b.title) + '</div><div class="a">by ' + esc(b.author) + '</div>' +
        '<div class="stars" aria-label="' + b.rating + ' of 5 stars">' + stars(b.rating) + '</div>' +
        '<div class="p">' + esc(b.genre) + ' · <a href="reading-room.html?book=' + b.id + '#reader">Read online</a></div></div></article>';
    }).join("") : '<p class="muted center" style="grid-column:1/-1">No volumes match your search. Try another title or genre.</p>';
  }

  function openBook(id) {
    var b = BOOKS.find(function (x) { return x.id === id; });
    if (!b) return;
    lastFocus = document.activeElement;
    box.innerHTML =
      '<button class="modal-close" data-close-modal aria-label="Close">×</button>' +
      "<div>" + cover(b, "div") + "</div>" +
      "<div>" +
        '<span class="kicker">' + esc(b.genre) + "</span>" +
        '<h2 id="book-title" style="margin-bottom:4px">' + esc(b.title) + "</h2>" +
        '<p class="lede" style="font-size:19px;margin:0 0 8px">by ' + esc(b.author) + "</p>" +
        '<div class="stars">' + stars(b.rating) + "</div>" +
        "<p>" + esc(b.blurb) + "</p>" +
        '<table class="ledger" style="font-size:15px;margin:14px 0 20px"><tr><td>Pages</td><td>' + b.pages + "</td></tr><tr><td>Published</td><td>" + b.year + " · GhostMyBook</td></tr><tr><td>Formats</td><td>Read online, Paperback, E-book</td></tr></table>" +
        '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
          '<a class="btn red sm" href="reading-room.html?book=' + b.id + '#reader">Read Online</a>' +
          '<button class="btn outline sm" data-add="' + b.id + '" data-format="Paperback">Add Paperback' + "</button>" +
          '<button class="btn outline sm" data-add="' + b.id + '" data-format="E-book">Add E-book' + "</button>" +
        "</div>" +
        '<p class="small muted added-note" style="display:none;margin-top:12px">✓ Placed in your satchel.</p>' +
      "</div>";
    modal.classList.add("open");
    box.querySelector(".modal-close").focus();
  }

  function closeBook() {
    modal.classList.remove("open");
    if (lastFocus) lastFocus.focus();
  }

  shelf.addEventListener("click", function (e) {
    var c = e.target.closest("[data-book]");
    if (c) openBook(c.getAttribute("data-book"));
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-close-modal]")) closeBook();
    var add = e.target.closest("[data-add]");
    if (add) {
      var b = BOOKS.find(function (x) { return x.id === add.getAttribute("data-add"); });
      var fmt = add.getAttribute("data-format");
      GMB.addToCart({ id: b.id, title: b.title, format: fmt, price: fmt === "E-book" ? b.ebook : b.price });
      box.querySelector(".added-note").style.display = "block";
    }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeBook(); });

  [q, g, s].forEach(function (el) { el.addEventListener("input", render); });
  var initial = new URLSearchParams(location.search).get("genre");
  if (initial) g.value = initial;
  render();
})();

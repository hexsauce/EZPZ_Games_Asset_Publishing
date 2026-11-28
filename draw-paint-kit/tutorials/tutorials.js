// EZPZ Draw & Paint Kit: the video tutorials page. A video loads only when it's played (YouTube's privacy-enhanced player);
// a chapter plays from its moment; search and the group chips narrow the cards.
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".tut"));
  var search = document.getElementById("search");
  var none = document.getElementById("none");
  var group = "";

  function play(card, at) {
    var id = card.getAttribute("data-id");
    if (!id) return;
    var box = card.querySelector(".tut-play");
    var frame = box.querySelector("iframe");
    var src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0" + (at ? "&start=" + at : "");
    if (!frame) {
      frame = document.createElement("iframe");
      frame.title = card.querySelector("h3").textContent;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      box.appendChild(frame);
    }
    frame.src = src;
  }

  function filter() {
    var words = (search.value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (card) {
      var text = card.getAttribute("data-search");
      var ok = (!group || card.getAttribute("data-group") === group) && words.every(function (w) { return text.indexOf(w) >= 0; });
      card.hidden = !ok;
      if (ok) shown++;
    });
    none.hidden = shown > 0;
  }

  cards.forEach(function (card) {
    card.querySelector(".tut-play").addEventListener("click", function () { play(card, 0); });
    Array.prototype.forEach.call(card.querySelectorAll(".tut-chapters button"), function (b) {
      b.addEventListener("click", function () { play(card, parseInt(b.getAttribute("data-at"), 10)); });
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (chip) {
    chip.addEventListener("click", function () {
      group = chip.getAttribute("data-group");
      Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) { c.classList.toggle("on", c === chip); });
      filter();
    });
  });
  search.addEventListener("input", filter);
})();

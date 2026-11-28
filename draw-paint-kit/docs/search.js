// Finds sections by their titles across every page (the list in sections.js); the docs read fine without it.
(function () {
  var box = document.getElementById("find"), list = document.getElementById("found");
  if (!box || !window.DOC_SECTIONS) { return; }
  box.hidden = false;
  box.addEventListener("input", function () {
    var words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.innerHTML = "";
    list.hidden = words.length === 0;
    if (words.length === 0) { return; }
    var shown = 0;
    for (var i = 0; i < DOC_SECTIONS.length && shown < 30; i++) {
      var s = DOC_SECTIONS[i], text = (s[2] + " " + s[3]).toLowerCase();
      if (words.every(function (w) { return text.indexOf(w) >= 0; })) {
        var item = document.createElement("li"), link = document.createElement("a");
        link.href = s[0] + (s[1] ? "#" + s[1] : "");
        link.textContent = s[3] + " (" + s[2] + ")";
        item.appendChild(link);
        list.appendChild(item);
        shown++;
      }
    }
    if (shown === 0) { list.innerHTML = "<li>Nothing with those words in a title.</li>"; }
  });
})();

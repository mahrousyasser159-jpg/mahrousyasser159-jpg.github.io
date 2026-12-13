/* Language toggle + small helpers. Arabic is the default. */
(function () {
  var KEY = "yn-lang";

  function apply(lang) {
    var rtl = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    var nodes = document.querySelectorAll("[data-ar]");
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute("data-" + lang);
      if (v !== null) nodes[i].textContent = v;
    }
    var btn = document.querySelector(".lang-btn");
    if (btn) {
      btn.textContent = rtl ? "EN" : "ع";
      btn.setAttribute("aria-label", rtl ? "Switch to English" : "التبديل إلى العربية");
    }
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || "ar");

  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".lang-btn") : null;
    if (!b) return;
    apply(document.documentElement.lang === "ar" ? "en" : "ar");
  });
})();

(function () {
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get("lang");
  var browserLang = (navigator.language || "fr").toLowerCase().startsWith("en") ? "en" : "fr";
  var active = queryLang === "en" || queryLang === "fr" ? queryLang : browserLang;

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.body.setAttribute("data-active-lang", lang);
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === lang ? "true" : "false");
    });
  }

  document.body.classList.add("js-ready");
  applyLang(active);

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.dataset.setLang;
      applyLang(next);
      var url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    });
  });
})();

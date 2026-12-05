/* Page transitions: fallback for browsers without cross-page View Transitions */
(function () {
  var supported = "CSSViewTransitionRule" in window;
  if (supported) return; // the CSS handles it natively

  var root = document.documentElement;
  root.classList.add("no-vt");

  // fade the old page out before navigating
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.origin !== location.origin) return;          // external, mailto, tel, wa.me
    if (a.pathname === location.pathname && a.hash) return; // same-page anchor

    e.preventDefault();
    root.classList.add("page-leaving");
    setTimeout(function () { window.location.href = a.href; }, 350);
  });

  // when coming back with the browser Back button, reset the page
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) root.classList.remove("page-leaving");
  });
})();

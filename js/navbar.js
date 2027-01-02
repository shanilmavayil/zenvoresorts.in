/* Shared navbar, footer and floating WhatsApp button for every page */
(function () {
  var C = window.ZENVO_CONFIG;

  var page = (location.pathname.split("/").pop() || "index").replace(".html", "") + ".html";
  function active(file) { return page === file ? ' aria-current="page"' : ""; }

  var header =
    '<header class="site-header">' +
      '<a class="logo" href="index.html">ZENVO RESORTS</a>' +
      '<button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
      '<nav id="site-nav" class="site-nav">' +
        '<a href="index.html"' + active("index.html") + '>Home</a>' +
        '<a href="resorts.html"' + active("resorts.html") + '>Resorts</a>' +
        '<a href="index.html#about">About</a>'+
        '<a class="btn btn-gold nav-cta" href="resorts.html">Explore Resorts</a>' +
      '</nav>' +
    '</header>';

 var ICON_PHONE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
var ICON_MAIL =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
var ICON_INSTA =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';

var footer =
  '<footer class="site-footer">' +
    '<div class="footer-inner">' +
      '<div class="footer-brand">' +
        '<a class="logo" href="index.html">ZENVO RESORTS</a>' +
        '<p>whether you are planning a quiet getaway or memorable retreat, zenvo resorts connects you with the best mountain stays in malabar </p>' +
 '</div>' +
      '<div class="footer-links">' +
        '<h3>Explore</h3>' +
        '<a href="index.html">Home</a>' +
        '<a href="resorts.html">Resorts</a>' +
        '<a href="index.html#about">About</a>' +
      '</div>' +
      '<div class="footer-links footer-contact">' +
        '<h3>Contact us</h3>' +
        '<a class="with-icon" href="tel:' + C.PHONE_LINK + '">' + ICON_PHONE + '<span>' + C.PHONE_DISPLAY + '</span></a>' +
        '<a class="with-icon" href="mailto:' + C.EMAIL + '">' + ICON_MAIL + '<span>' + C.EMAIL + '</span></a>' +
        '<a class="with-icon" href="https://instagram.com/' + C.INSTAGRAM_HANDLE + '" target="_blank" rel="noopener">' + ICON_INSTA + '<span>' + C.INSTAGRAM_HANDLE + '</span></a>' +
      '</div>' +
    '</div>' +
    '<p class="footer-copy">&copy; ' + new Date().getFullYear() + ' Zenvo Resorts. All rights reserved.</p>' +
  '</footer>';

  var waText = encodeURIComponent("Hi Zenvo Resorts, I would like to know more about your resorts.");
  var whatsapp =
    '<a class="wa-float" href="https://wa.me/' + C.WHATSAPP_NUMBER + '?text=' + waText + '" ' +
       'target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>' +
    '</a>';

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;
  if (C.SHOW_WHATSAPP_BUTTON) document.body.insertAdjacentHTML("beforeend", whatsapp);

  /* Phone menu */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();

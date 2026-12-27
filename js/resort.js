/* Resort details page: fills the page from js/resorts-data.js, runs the photo slider
   and sends the booking request to WhatsApp. The resort comes from the link: resort.html?id=hill-view */
(function () {
  var C = window.ZENVO_CONFIG || {};
  var list = window.ZENVO_RESORTS || [];
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var id = new URLSearchParams(location.search).get("id");
  var r = list.filter(function (x) { return x.id === id; })[0];

  if (!r) {                       // link does not match any resort
    $("rd-page").hidden = true;
    $("rd-missing").hidden = false;
    return;
  }

  /* ===== fill the page ===== */
  var place = r.place ? String(r.place) : "Kakkadampoyil";
  var location_ = r.location || place.charAt(0).toUpperCase() + place.slice(1);
  var minG = (r.guests && r.guests[0]) || 1;
  var maxG = (r.guests && r.guests[1]) || null;

  document.title = r.name + " | Zenvo Resorts";
  $("rd-name").textContent = r.name;
  $("rd-loc").textContent = location_;
  if (r.intro) { $("rd-intro").textContent = r.intro; } else { $("rd-intro").hidden = true; }
  $("rd-price").textContent = "\u20B9" + Number(r.price).toLocaleString("en-IN");
  $("rd-c-loc").textContent = location_;
  $("rd-c-name").textContent = r.cardName || r.name;
  $("rd-c-cap").textContent = maxG ? minG + " to " + maxG + " adults" : "From " + minG + " adults";
  $("rd-guests").placeholder = maxG ? "Enter No. (" + minG + " to " + maxG + ")" : "Enter number";

  var kidsName = r.childAge ? "Children (" + r.childAge + ")" : "Children";
  $("rd-kids-label").textContent = r.childAge ? "Children (" + r.childAge + " yrs)" : "Children";
  $("rd-kids-note").textContent = r.childRate ? "\u20B9" + r.childRate + " per child" : "";

  if (r.facilities && r.facilities.length) {
    $("rd-fac").innerHTML = r.facilities.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("");
  } else { $("rd-sec-fac").hidden = true; }

  if (r.know && r.know.length) {
    $("rd-know").innerHTML = r.know.map(function (k) { return "<div><span>" + esc(k[0]) + "</span><span>" + esc(k[1]) + "</span></div>"; }).join("");
  } else { $("rd-sec-know").hidden = true; }

  /* ===== photo slider (swipe, arrows, thumbnails, dots) ===== */
  var base = C.IMAGE_BASE_URL || "";
  var imgs = (r.images || []).map(function (f) { return /^https?:\/\//.test(f) ? f : base + (r.folder ? r.folder + "/" : "") + f; });
  var n = imgs.length;
  var track = $("rd-track"), thumbs = $("rd-thumbs"), dots = $("rd-dots");

  track.innerHTML = imgs.map(function (src, i) {
    return '<div class="rd-slide"><img src="' + esc(src) + '" alt="' + esc(r.name) + ' photo ' + (i + 1) + '"' + (i ? ' loading="lazy"' : "") + ' onerror="this.remove()"></div>';
  }).join("");

  if (n < 2) {                    // one photo: no arrows, counter, thumbnails or dots
    ["rd-prev", "rd-next", "rd-count"].forEach(function (k) { $(k).hidden = true; });
    thumbs.hidden = true; dots.hidden = true;
  } else {
    thumbs.innerHTML = imgs.map(function (src, i) {
      return '<button type="button" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()"></button>';
    }).join("");
    dots.innerHTML = imgs.map(function () { return "<i></i>"; }).join("");

    var cur = 0;
    var show = function (i) {
      cur = i;
      $("rd-count").textContent = (i + 1) + " / " + n;
      Array.prototype.forEach.call(thumbs.children, function (b, k) { b.classList.toggle("is-on", k === i); });
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle("is-on", k === i); });
    };
    var go = function (i) {
      i = (i + n) % n;
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    };
    track.addEventListener("scroll", function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur) show(i);
    }, { passive: true });
    $("rd-prev").addEventListener("click", function () { go(cur - 1); });
    $("rd-next").addEventListener("click", function () { go(cur + 1); });
    Array.prototype.forEach.call(thumbs.children, function (b, i) { b.addEventListener("click", function () { go(i); }); });
    show(0);
  }

  /* ===== dates ===== */
  var ci = $("rd-ci"), co = $("rd-co");
  var iso = function (d) { return d.toISOString().split("T")[0]; };
  var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  ci.min = iso(today);
  co.min = iso(today);

  ci.addEventListener("change", function () {
    if (!ci.value) return;
    var next = new Date(ci.value); next.setDate(next.getDate() + 1);
    co.min = iso(next);
    if (!co.value || co.value <= ci.value) co.value = iso(next);
  });

  var fmt = function (s) { return s.split("-").reverse().join("-"); };   // 2026-12-18 -> 18-12-2026

  /* ===== Request booking -> WhatsApp ===== */
  $("rd-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var guestName = $("rd-guest-name").value.trim();
    var g = parseInt($("rd-guests").value, 10);
    var kids = Math.max(0, parseInt($("rd-kids").value, 10) || 0);
    var err = function (msg) { $("rd-err").textContent = msg; };

    if (guestName.length < 2) return err("Enter your name.");
    if (!ci.value || !co.value) return err("Choose your check-in and check-out dates.");
    if (co.value <= ci.value) return err("Check-out must be after check-in.");
    if (!g || g < minG || (maxG && g > maxG)) {
      return err(maxG ? "Guests must be between " + minG + " and " + maxG + "." : "Minimum " + minG + " guests.");
    }
    err("");

    var msg = [
      "*New Booking Request*",
      "Resort: " + r.name,
      "Name: " + guestName,
      "Check-in: " + fmt(ci.value),
      "Check-out: " + fmt(co.value),
      "Adults: " + g,
      kidsName + ": " + kids
    ].join("\n");

    var url = "https://wa.me/" + C.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    window.location.href = url;
  });
})();
document.querySelectorAll('input[type="date"]').forEach(input => {
  const wrap = document.createElement('div');
  wrap.className = 'date-wrap';
  input.parentNode.insertBefore(wrap, input);
  wrap.appendChild(input);

  const update = () => wrap.classList.toggle('filled', !!input.value);
  input.addEventListener('input', update);
  input.addEventListener('change', update);
  input.form?.addEventListener('reset', () => setTimeout(update));
  update();
});


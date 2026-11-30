/* =========================================================
   Coaching Website ·.site.js
   ---------------------------------------------------------
   ALLE wichtigen Einstellungen stehen hier in SITE.
   Nach dem Ändern einfach speichern – weitere Anpassungen
   an den Seiten sind nicht nötig.
   ========================================================= */

var SITE = {
  /* Persönliche Daten – erscheinen auf allen Seiten */
  name:    "Ekkehard Plinski",
  email:   "ep@selbstbewusst-coaching.de",
  phone:   "+49 179 7728930",
  city:    "Magstadt",
  address: "Warmbronner Str. 16, 71106 Magstadt",

  /* Calendly
     calendly      = Profil-Link (zeigt alle Termintypen)
     calendlyEvent = Link zu EINEM Termintyp, z. B.
                     https://calendly.com/oleksiizotov06/30min
                     Wenn ausgefüllt, wird dieser bevorzugt verwendet. */
  calendly:      "https://calendly.com/oleksiizotov06",
  calendlyEvent: "https://calendly.com/oleksiizotov06/30min",

  /* Optional */
  reviews: "",              // Link zu Google-/Bewertungsprofil
  video:   "",              // z. B. "assets/intro.mp4" – leer = Platzhalter

  /* Datenschutz
     requireConsent = false: Kalender lädt automatisch, wenn die
                             Buchungsseite sichtbar wird.
     requireConsent = true : Kalender lädt erst nach Klick auf
                             „Kalender laden“ (empfohlen bei
                             strenger DSGVO-Auslegung). */
  requireConsent: false,
  hideGdprBanner: true
};

/* =========================================================
   Ab hier nichts mehr ändern nötig
   ========================================================= */
(function () {
  "use strict";

  var doc = document;
  var $ = function (id) { return doc.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); };

  /* --- no-js Flag entfernen (Scroll-Animationen aktivieren) --- */
  doc.documentElement.classList.remove("no-js");

  /* --- Text-/Link-Platzhalter zentral befüllen --- */
  function applyBindings() {
    $$("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind");
      var val = SITE[key];
      if (val === undefined || val === null || val === "") {
        if (key === "reviews" && el.tagName === "A") {
          el.removeAttribute("href");
          el.classList.add("disabled");
          el.setAttribute("aria-disabled", "true");
        }
        return;
      }
      if (el.hasAttribute("data-href")) {
        el.setAttribute("href", val);
      } else {
        if (el.hasAttribute("data-mailto")) el.setAttribute("href", "mailto:" + val);
        else if (el.hasAttribute("data-tel")) el.setAttribute("href", "tel:" + String(val).replace(/[^+\d]/g, ""));
        el.textContent = val;
      }
    });

    /* Titel und Meta-Title ebenfalls befüllen */
    var title = doc.title
      .replace("[Vorname Nachname]", SITE.name)
      .replace("[Ort]", SITE.city);
    doc.title = title;
    var og = doc.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute("content", title);
  }

  /* --- Jahr im Footer --- */
  var yr = $("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* --- Header: Schatten beim Scrollen --- */
  var hd = $("hd");
  function onScroll() { if (hd) hd.classList.toggle("scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --- Mobile Navigation --- */
  var mb = $("mb"), nav = $("nav");
  if (mb && nav) {
    function setNav(open) {
      nav.classList.toggle("open", open);
      mb.setAttribute("aria-expanded", open ? "true" : "false");
      mb.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    }
    mb.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setNav(false); });
  }

  /* --- Floating Contact Widget --- */
  var fw = $("fw"), fb = $("fb"), fc = $("fc");
  if (fw && fb && fc) {
    function setWidget(open) {
      fc.hidden = !open;
      fb.setAttribute("aria-expanded", open ? "true" : "false");
      fb.setAttribute("aria-label", open ? "Kontakt schließen" : "Kontakt öffnen");
    }
    fb.addEventListener("click", function (e) {
      e.stopPropagation();
      setWidget(fc.hidden);
    });
    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      fw.addEventListener("mouseenter", function () { setWidget(true); });
      fw.addEventListener("mouseleave", function () { setWidget(false); });
    }
    doc.addEventListener("click", function (e) { if (!fw.contains(e.target)) setWidget(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") { setWidget(false); if (fb) fb.focus(); } });
  }

  /* --- Scroll Reveal --- */
  var reveals = $$(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window) {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("in"); ro.unobserve(entry.target); }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
      reveals.forEach(function (el) { ro.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* --- Fotos automatisch einblenden, sobald datei vorhanden --- */
  $$("img[data-auto]").forEach(function (img) {
    function show() {
      img.hidden = false;
      var art = img.closest(".portrait-art");
      if (art) art.classList.add("has-photo");
    }
    if (img.complete && img.naturalWidth > 0) show();
    img.addEventListener("load", show);
  });

  /* --- Video --- */
  $$(".play").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var frame = btn.closest(".video") || btn.parentElement;
      if (!SITE.video) {
        frame.innerHTML = '<p>Das Video folgt in Kürze.</p>';
        return;
      }
      frame.innerHTML = '<video controls autoplay playsinline preload="metadata" src="' + SITE.video + '"></video>';
    });
  });

  /* =========================================================
     CALENDLY
     ========================================================= */
  var calLoaded = false;
  var calLoading = null;

  function calUrl() {
    var base = SITE.calendlyEvent || SITE.calendly || "";
    base = base.replace(/[?&].*$/, "");
    var q = [];
    if (SITE.hideGdprBanner) q.push("hide_gdpr_banner=1");
    q.push("background_color=F7F5EF", "text_color=222222", "primary_color=1F2E44");
    return base + (base.indexOf("?") >= 0 ? "&" : "?") + q.join("&");
  }

  function loadCalendly() {
    if (calLoaded && window.Calendly) return Promise.resolve();
    if (calLoading) return calLoading;

    var css = doc.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    doc.head.appendChild(css);

    calLoading = new Promise(function (resolve, reject) {
      var s = doc.createElement("script");
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.async = true;
      s.onload = function () { calLoaded = true; resolve(); };
      s.onerror = function () { calLoading = null; reject(new Error("Calendly script failed")); };
      doc.body.appendChild(s);
    });
    return calLoading;
  }

  function fallback(box, msg) {
    box.innerHTML =
      '<div class="cal-fallback">' +
      '<h3>Kalender momentan nicht verfügbar</h3>' +
      '<p>' + (msg || 'Der Kalender konnte nicht geladen werden. Bitte versuche es erneut oder kontaktiere mich direkt.') + '</p>' +
      '<a class="btn" href="' + (SITE.calendly || "termin.html") + '" target="_blank" rel="noopener">Direkt zu Calendly <span class="arr" aria-hidden="true">↗</span></a>' +
      '<a class="btn ghost" href="mailto:' + SITE.email + '">E-Mail schreiben</a>' +
      '</div>';
  }

  /* Inline-Kalender auf termin.html */
  var cal = $("cal");
  if (cal) {
    function initInline() {
      var box = $("cal-box") || cal;
      box.innerHTML = '<div class="cal-loading"><span class="spin" aria-hidden="true"></span><span>Kalender wird geladen …</span></div>';
      loadCalendly().then(function () {
        box.innerHTML = "";
        window.Calendly.initInlineWidget({
          url: calUrl(),
          parentElement: box,
          autoLoad: true
        });
        window.setTimeout(function () {
          if (!box.querySelector("iframe")) fallback(box);
        }, 12000);
      }).catch(function () { fallback(box); });
    }

    if (SITE.requireConsent) {
      cal.classList.add("cal-box");
      cal.innerHTML =
        '<div class="cal-fallback">' +
        '<h3>Freie Termine ansehen</h3>' +
        '<p>Für die Anzeige des Kalenders wird Calendly (USA) geladen. Dabei werden Daten an Calendly übermittelt.</p>' +
        '<button class="btn" type="button" id="cal-consent">Kalender laden</button>' +
        '<p class="small">Details in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
        '</div>';
      var consent = $("cal-consent");
      if (consent) consent.addEventListener("click", initInline);
    } else if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          io.disconnect();
          initInline();
        }
      }, { rootMargin: "250px 0px" });
      io.observe(cal);
    } else {
      initInline();
    }
  }

  /* Popup-Buttons überall (data-calendly-popup) */
  $$("[data-calendly-popup]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (el.tagName === "A") e.preventDefault();
      loadCalendly().then(function () {
        window.Calendly.initPopupWidget({ url: calUrl() });
      }).catch(function () { window.location.href = SITE.calendly; });
    });
  });

  applyBindings();
})();

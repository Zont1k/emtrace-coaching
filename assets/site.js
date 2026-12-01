var SITE = {
  name: "Ekkehard Plinski",
  email: "ep@selbstbewusst-coaching.de",
  phone: "+49 179 7728930",
  city: "Magstadt",
  address: "Warmbronner Str. 16, 71106 Magstadt",
  calendly: "https://calendly.com/oleksiizotov06",
  calendlyEvent: "https://calendly.com/oleksiizotov06/30min",
  reviews: "",
  video: "",
  requireConsent: false,
  hideGdprBanner: true
};

(function () {
  "use strict";

  var doc = document;
  var $ = function (id) { return doc.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); };
  var q = function (sel, root) { return (root || doc).querySelector(sel); };
  var bookStep = function () {};

  doc.documentElement.classList.remove("no-js");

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
    var title = doc.title.replace("[Vorname Nachname]", SITE.name).replace("[Ort]", SITE.city);
    doc.title = title;
    var og = q('meta[property="og:title"]');
    if (og) og.setAttribute("content", title);
  }

  var yr = $("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  var hd = $("hd");
  function onScroll() {
    if (hd) hd.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var mb = $("mb");
  var nav = $("nav");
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

  var fw = $("fw");
  var fb = $("fb");
  var fc = $("fc");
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
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setWidget(false);
        if (fb) fb.focus();
      }
    });
    var ft = q(".ft");
    if (ft) {
      function syncFooter() {
        var r = ft.getBoundingClientRect();
        fw.classList.toggle("on-dark", r.top < window.innerHeight - 24 && r.bottom > 0);
      }
      window.addEventListener("scroll", syncFooter, { passive: true });
      window.addEventListener("resize", syncFooter);
      syncFooter();
      if ("IntersectionObserver" in window) {
        var fio = new IntersectionObserver(syncFooter, { rootMargin: "0px 0px -24px 0px" });
        fio.observe(ft);
      }
    }
  }

  var chk = $("check");
  var chkResult = $("check-result");
  if (chk && chkResult) {
    $$("[data-check]", chk).forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$("[data-check]", chk).forEach(function (item) {
          item.classList.remove("on");
          item.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("on");
        btn.setAttribute("aria-pressed", "true");
        chkResult.hidden = false;
        chkResult.classList.add("in");
      });
    });
  }

  var reveals = $$(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window) {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            ro.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
      reveals.forEach(function (el) { ro.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }
  }

  $$("img[data-auto]").forEach(function (img) {
    var frame = img.closest(".photo-frame") || img.closest(".video-frame");
    function show() {
      img.hidden = false;
      if (frame) frame.classList.add("has-photo");
    }
    if (img.complete && img.naturalWidth > 0) show();
    img.addEventListener("load", show);
  });

  $$(".video-frame").forEach(function (frame) {
    var btn = q(".play", frame);
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!SITE.video) {
        frame.innerHTML = '<p class="video-label">Video hier einfügen</p>';
        return;
      }
      frame.innerHTML = '<video controls autoplay playsinline preload="metadata" src="' + SITE.video + '"></video>';
    });
  });

  function initReviews() {
    var track = $("rev-track");
    var prev = $("rev-prev");
    var next = $("rev-next");
    var dots = $("rev-dots");
    if (!track || !prev || !next || !dots) return;
    var slides = $$(".rev-slide", track);
    if (!slides.length) return;
    var page = 0;
    var per = 2;
    var pages = 1;

    function metrics() {
      per = window.matchMedia && window.matchMedia("(max-width:900px)").matches ? 1 : 2;
      pages = Math.max(1, Math.ceil(slides.length / per));
    }
    function update() {
      $$("button", dots).forEach(function (b, i) {
        b.classList.toggle("on", i === page);
        b.setAttribute("aria-current", i === page ? "true" : "false");
      });
      prev.disabled = page <= 0;
      next.disabled = page >= pages - 1;
    }
    function go(index) {
      page = Math.max(0, Math.min(pages - 1, index));
      var target = slides[page * per];
      if (target) track.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      update();
    }
    function fromScroll() {
      var best = 0;
      var dist = Infinity;
      for (var i = 0; i < pages; i++) {
        var el = slides[i * per];
        if (!el) continue;
        var d = Math.abs(track.scrollLeft - el.offsetLeft);
        if (d < dist) { dist = d; best = i; }
      }
      return best;
    }
    function build() {
      metrics();
      dots.innerHTML = "";
      for (var i = 0; i < pages; i++) {
        (function (index) {
          var b = doc.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Bewertung " + (index + 1) + " anzeigen");
          b.addEventListener("click", function () { go(index); });
          dots.appendChild(b);
        })(i);
      }
      page = 0;
      track.scrollLeft = 0;
      update();
    }
    prev.addEventListener("click", function () { go(page - 1); });
    next.addEventListener("click", function () { go(page + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(page + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(page - 1); }
    });
    track.addEventListener("scroll", function () {
      var p = fromScroll();
      if (p !== page) { page = p; update(); }
    }, { passive: true });
    var lastPer = 0;
    function onResize() {
      var m = window.matchMedia && window.matchMedia("(max-width:900px)").matches ? 1 : 2;
      if (m !== lastPer) { lastPer = m; build(); }
    }
    window.addEventListener("resize", onResize);
    onResize();
  }

  function initBookSteps() {
    var steps = $("book-steps");
    if (!steps) return;
    var items = $$("li", steps);
    if (!items.length) return;
    function setStep(n) {
      items.forEach(function (li, i) {
        var num = i + 1;
        li.classList.toggle("on", num === n);
        li.classList.toggle("done", num < n);
      });
    }
    bookStep = setStep;
    var box = $("cal-box") || $("cal");
    if (box) {
      box.addEventListener("click", function () {
        if (box.querySelector("iframe")) setStep(2);
      });
      window.addEventListener("blur", function () {
        window.setTimeout(function () {
          var a = doc.activeElement;
          if (a && a.tagName === "IFRAME" && box.contains(a)) setStep(2);
        }, 0);
      });
    }
    window.addEventListener("message", function (e) {
      if (e.origin.indexOf("calendly.com") < 0) return;
      var raw = "";
      try { raw = typeof e.data === "string" ? e.data : JSON.stringify(e.data || {}); } catch (err) { raw = ""; }
      if (/event_scheduled|booking_created/.test(raw)) { setStep(3); return; }
      if (/date|time_selected|event_type_selected/.test(raw)) setStep(2);
    });
  }

  initReviews();
  initBookSteps();

  var calLoaded = false;
  var calLoading = null;

  function calUrl() {
    var base = SITE.calendlyEvent || SITE.calendly || "";
    base = base.replace(/[?&].*$/, "");
    var qp = [];
    if (SITE.hideGdprBanner) qp.push("hide_gdpr_banner=1");
    qp.push("background_color=F7F5EF", "text_color=222222", "primary_color=1F2E44");
    return base + (base.indexOf("?") >= 0 ? "&" : "?") + qp.join("&");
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
      s.onerror = function () { calLoading = null; reject(new Error("Calendly unavailable")); };
      doc.body.appendChild(s);
    });
    return calLoading;
  }

  function fallback(box) {
    var url = SITE.calendlyEvent || SITE.calendly || "termin.html";
    box.innerHTML =
      '<div class="cal-fallback">' +
      '<h3>Kalender gerade nicht verfügbar</h3>' +
      '<p>Schreib mir kurz oder buche direkt über Calendly.</p>' +
      '<a class="btn" href="' + url + '" target="_blank" rel="noopener">Direkt zu Calendly</a>' +
      '<a class="btn ghost" href="mailto:' + SITE.email + '">E-Mail schreiben</a>' +
      '</div>';
  }

  var cal = $("cal");
  if (cal) {
    function initInline() {
      var box = $("cal-box") || cal;
      var overlay = doc.createElement("div");
      overlay.className = "cal-loading";
      overlay.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Kalender wird geladen …</span>';
      box.innerHTML = "";
      box.appendChild(overlay);
      loadCalendly().then(function () {
        var done = false;
        var iframe = null;
        var mo = null;
        function ready() {
          if (done) return;
          done = true;
          if (mo) mo.disconnect();
          if (overlay.parentNode) overlay.remove();
          var current = $("book-steps");
          if (current && !current.querySelector("li.on")) bookStep(1);
        }
        function watch() {
          var f = box.querySelector("iframe");
          if (f && f !== iframe) {
            iframe = f;
            iframe.addEventListener("load", ready);
          }
        }
        window.Calendly.initInlineWidget({
          url: calUrl(),
          parentElement: box,
          autoLoad: true
        });
        watch();
        if ("MutationObserver" in window) {
          mo = new MutationObserver(watch);
          mo.observe(box, { childList: true, subtree: true });
        }
        window.setTimeout(function () {
          if (!done) {
            fallback(box);
            bookStep(0);
          }
        }, 15000);
      }).catch(function () { fallback(box); });
    }

    if (SITE.requireConsent) {
      cal.classList.add("cal-box");
      cal.innerHTML =
        '<div class="cal-fallback">' +
        '<h3>Freie Termine ansehen</h3>' +
        '<p>Für den Kalender wird Calendly geladen. Dabei werden Daten an Calendly übermittelt.</p>' +
        '<button class="btn" type="button" id="cal-consent">Kalender laden</button>' +
        '<p class="small"><a href="datenschutz.html">Datenschutz</a></p>' +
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

  $$("[data-calendly-popup]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (el.tagName === "A") e.preventDefault();
      if (el.disabled) return;
      var old = el.textContent;
      el.disabled = true;
      el.textContent = "Kalender wird geladen …";
      loadCalendly().then(function () {
        window.Calendly.initPopupWidget({ url: calUrl() });
        el.disabled = false;
        el.textContent = old;
      }).catch(function () {
        el.disabled = false;
        el.textContent = old;
        window.location.href = SITE.calendlyEvent || SITE.calendly;
      });
    });
  });

  applyBindings();
})();

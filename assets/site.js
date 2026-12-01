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
  var setCalHeight = function () {};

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
    var darkParts = $$(".dark,.navy,.ft");
    function syncDark() {
      var r = fb.getBoundingClientRect();
      var y = r.top + r.height / 2;
      var hit = darkParts.some(function (part) {
        var p = part.getBoundingClientRect();
        return p.top <= y && p.bottom >= y;
      });
      fw.classList.toggle("on-dark", hit);
    }
    window.addEventListener("scroll", syncDark, { passive: true });
    window.addEventListener("resize", syncDark);
    syncDark();
    if ("IntersectionObserver" in window && darkParts.length) {
      var dio = new IntersectionObserver(syncDark, { rootMargin: "0px 0px -24px 0px" });
      darkParts.forEach(function (part) { dio.observe(part); });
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

  $$("img").forEach(function (img) {
    img.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    img.addEventListener("dragstart", function (e) { e.preventDefault(); });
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
    var originals = $$(".rev-slide", track);
    var count = originals.length;
    if (!count) return;
    var per = 2;
    var pages = 1;
    var page = 0;
    var slides = [];
    var animating = false;
    var normalizeTimer = null;
    var lastPer = 0;

    function cleanClone(node) {
      var items = [node].concat(Array.prototype.slice.call(node.querySelectorAll(".reveal")));
      items.forEach(function (el) { el.classList.remove("reveal", "d1", "d2", "d3"); });
      node.setAttribute("aria-hidden", "true");
      return node;
    }
    function realStart(p) { return count + p * per; }
    function cloneStart(p) { return p * per; }
    function afterStart(p) { return count * 2 + p * per; }
    function jump(index) {
      var el = slides[index];
      if (el) track.scrollLeft = el.offsetLeft;
    }
    function update() {
      $$("button", dots).forEach(function (b, i) {
        b.classList.toggle("on", i === page);
        if (i === page) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
    }
    function setPage(p) {
      page = ((p % pages) + pages) % pages;
      update();
    }
    function scrollToIndex(index, done) {
      var el = slides[index];
      if (!el) { animating = false; return; }
      animating = true;
      var finished = false;
      function finish() {
        if (finished) return;
        finished = true;
        track.removeEventListener("scrollend", finish);
        window.clearTimeout(timer);
        if (done) done();
        animating = false;
        update();
      }
      track.addEventListener("scrollend", finish, { once: true });
      var timer = window.setTimeout(finish, 520);
      track.scrollTo({ left: el.offsetLeft, behavior: "smooth" });
    }
    function step(dir) {
      if (pages < 2) return;
      if (dir > 0 && page === pages - 1) {
        scrollToIndex(afterStart(0), function () { jump(realStart(0)); setPage(0); });
        return;
      }
      if (dir < 0 && page === 0) {
        scrollToIndex(cloneStart(pages - 1), function () { jump(realStart(pages - 1)); setPage(pages - 1); });
        return;
      }
      var target = (page + dir + pages) % pages;
      scrollToIndex(realStart(target), function () { setPage(target); });
    }
    function go(p) {
      var target = ((p % pages) + pages) % pages;
      if (target === page) return;
      scrollToIndex(realStart(target), function () { setPage(target); });
    }
    function nearest() {
      var best = { index: realStart(0), page: 0, distance: Infinity };
      for (var p = 0; p < pages; p++) {
        [cloneStart(p), realStart(p), afterStart(p)].forEach(function (index) {
          var el = slides[index];
          if (!el) return;
          var d = Math.abs(track.scrollLeft - el.offsetLeft);
          if (d < best.distance) best = { index: index, page: p, distance: d };
        });
      }
      return best;
    }
    function normalize() {
      var m = nearest();
      if (m.page !== page) setPage(m.page);
      if (m.index < count || m.index >= count * 2) jump(realStart(m.page));
    }
    function build() {
      per = window.matchMedia && window.matchMedia("(max-width:900px)").matches ? 1 : 2;
      pages = Math.max(1, Math.ceil(count / per));
      lastPer = per;
      var before = originals.map(function (el) { return cleanClone(el.cloneNode(true)); });
      var after = originals.map(function (el) { return cleanClone(el.cloneNode(true)); });
      track.innerHTML = "";
      before.forEach(function (el) { track.appendChild(el); });
      originals.forEach(function (el) { track.appendChild(el); });
      after.forEach(function (el) { track.appendChild(el); });
      slides = before.concat(originals, after);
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
      setPage(0);
      jump(realStart(0));
    }
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    track.addEventListener("scroll", function () {
      if (animating) return;
      var m = nearest();
      if (m.page !== page) setPage(m.page);
      window.clearTimeout(normalizeTimer);
      normalizeTimer = window.setTimeout(normalize, 170);
    }, { passive: true });
    function onResize() {
      var m = window.matchMedia && window.matchMedia("(max-width:900px)").matches ? 1 : 2;
      if (m !== lastPer) build();
    }
    window.addEventListener("resize", onResize);
    build();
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
        li.classList.toggle("done", num > 0 && num < n);
      });
    }
    bookStep = setStep;
    window.addEventListener("message", function (e) {
      if (!/^https:\/\/(www\.)?calendly\.com$/.test(e.origin)) return;
      var data = e.data;
      if (typeof data === "string") {
        try { data = JSON.parse(data); } catch (err) { return; }
      }
      if (!data || !data.event) return;
      if (data.event === "calendly.event_type_viewed") setStep(1);
      else if (data.event === "calendly.date_and_time_selected") setStep(2);
      else if (data.event === "calendly.event_scheduled") setStep(3);
      else if (data.event === "calendly.page_height") setCalHeight(data.payload && data.payload.height);
    });
  }

  initReviews();
  initBookSteps();

  var calLoaded = false;
  var calLoading = null;
  var calBusy = false;
  var calAttempt = 0;
  var retryTimer = null;
  var calHeight = 0;
  var initInline = function () {};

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
    if (!q('link[href="https://assets.calendly.com/assets/external/widget.css"]')) {
      var css = doc.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://assets.calendly.com/assets/external/widget.css";
      doc.head.appendChild(css);
    }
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

  function stopRetry() {
    if (retryTimer !== null) {
      window.clearInterval(retryTimer);
      retryTimer = null;
    }
  }

  function scheduleRetry() {
    if (retryTimer !== null) return;
    retryTimer = window.setInterval(function () {
      if (doc.hidden) return;
      calBusy = false;
      initInline();
    }, 30000);
  }

  setCalHeight = function (height) {
    var box = $("cal");
    if (!box) return;
    var h = Number(height);
    if (!isFinite(h) || h <= 0) return;
    calHeight = h;
    var reserve = window.innerWidth <= 640 ? 120 : 150;
    var max = Math.max(360, window.innerHeight - reserve);
    box.style.height = Math.min(Math.max(h, 360), max) + "px";
  };

  window.addEventListener("resize", function () {
    if (calHeight) setCalHeight(calHeight);
  });

  function fallback(box) {
    var url = SITE.calendlyEvent || SITE.calendly || "termin.html";
    var mail = SITE.email || "";
    var phone = SITE.phone || "";
    var digits = String(phone).replace(/[^+\d]/g, "");
    box.innerHTML =
      '<div class="cal-fallback">' +
      '<h3>Leider ist der Kalender gerade nicht verfügbar.</h3>' +
      '<p>Schreib mir kurz oder ruf mich an. Ich melde mich persönlich.</p>' +
      '<p><a href="mailto:' + mail + '">' + mail + '</a></p>' +
      '<p><a href="tel:' + digits + '">' + phone + '</a></p>' +
      '<a class="btn" href="' + url + '" target="_blank" rel="noopener">Direkt zu Calendly</a>' +
      '<button class="btn ghost" type="button" id="cal-retry">Erneut versuchen</button>' +
      '</div>';
    var retry = $("cal-retry");
    if (retry) retry.addEventListener("click", function () {
      stopRetry();
      calBusy = false;
      initInline();
    });
    bookStep(0);
    scheduleRetry();
  }

  var cal = $("cal");
  if (cal) {
    initInline = function () {
      if (calBusy) return;
      calBusy = true;
      var current = ++calAttempt;
      var box = $("cal");
      if (!box) return;
      var overlay = doc.createElement("div");
      overlay.className = "cal-loading";
      overlay.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Kalender wird geladen …</span>';
      box.innerHTML = "";
      box.appendChild(overlay);
      if (calHeight) box.style.height = calHeight + "px";
      loadCalendly().then(function () {
        if (current !== calAttempt) return;
        var done = false;
        var iframe = null;
        var mo = null;
        function ready() {
          if (done || current !== calAttempt) return;
          done = true;
          if (mo) mo.disconnect();
          if (overlay.parentNode) overlay.remove();
          calBusy = false;
          stopRetry();
          var currentSteps = $("book-steps");
          if (currentSteps && !currentSteps.querySelector("li.on")) bookStep(1);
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
          if (!done && current === calAttempt) {
            fallback(box);
            calBusy = false;
          }
        }, 12000);
      }).catch(function () {
        if (current !== calAttempt) return;
        fallback(box);
        calBusy = false;
      });
    };

    if (SITE.requireConsent) {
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

    window.addEventListener("online", function () {
      stopRetry();
      calBusy = false;
      initInline();
    });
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

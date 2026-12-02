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
  hideGdprBanner: false
};

(function () {
  "use strict";

  var doc = document;
  var win = window;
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
    doc.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || mb.contains(e.target)) return;
      setNav(false);
    });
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
    var index = 0;
    var page = 0;
    var slides = [];
    var step = 0;
    var animating = false;
    var lastPer = 0;
    var dragging = false;
    var startX = 0;
    var startY = 0;
    var moveX = 0;

    function cleanClone(node) {
      var items = [node].concat(Array.prototype.slice.call(node.querySelectorAll(".reveal")));
      items.forEach(function (el) { el.classList.remove("reveal", "d1", "d2", "d3"); });
      node.setAttribute("aria-hidden", "true");
      return node;
    }
    function pageOf(i) { return ((((i - count) / per) % pages) + pages) % pages; }
    function measure() {
      var styles = win.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 0;
      var width = slides[0] ? slides[0].getBoundingClientRect().width : 0;
      step = (width + gap) * per;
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
    function place(i, animate) {
      index = i;
      if (!animate) track.style.transition = "none";
      track.style.transform = "translate3d(" + (-index * step) + "px,0,0)";
      if (!animate) {
        void track.offsetWidth;
        track.style.transition = "";
      }
    }
    function normalize(target) {
      var wrapped = (((target - count) % count) + count) % count + count;
      place(wrapped, false);
      setPage(pageOf(wrapped));
    }
    function animateTo(target, targetPage) {
      animating = true;
      place(target, true);
      setPage(targetPage);
      var finished = false;
      function finish() {
        if (finished) return;
        finished = true;
        track.removeEventListener("transitionend", onEnd);
        win.clearTimeout(timer);
        normalize(target);
        animating = false;
      }
      function onEnd(e) {
        if (e.target !== track || e.propertyName !== "transform") return;
        finish();
      }
      track.addEventListener("transitionend", onEnd);
      var timer = win.setTimeout(finish, 560);
    }
    function slide(dir) {
      if (animating || pages < 2) return;
      var target = index + dir * per;
      animateTo(target, pageOf(target));
    }
    function go(p) {
      if (animating) return;
      var targetPage = ((p % pages) + pages) % pages;
      if (targetPage === page) return;
      animateTo(count + targetPage * per, targetPage);
    }
    function build() {
      per = win.matchMedia && win.matchMedia("(max-width:900px)").matches ? 1 : 2;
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
      measure();
      setPage(0);
      place(count, false);
    }
    function pointerDown(e) {
      if (animating || (e.pointerType === "mouse" && e.button !== 0)) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      moveX = 0;
      track.style.transition = "none";
      if (track.setPointerCapture) track.setPointerCapture(e.pointerId);
    }
    function pointerMove(e) {
      if (!dragging) return;
      moveX = e.clientX - startX;
      if (Math.abs(moveX) > Math.abs(e.clientY - startY) && e.cancelable) e.preventDefault();
      track.style.transform = "translate3d(" + (-index * step + moveX) + "px,0,0)";
    }
    function pointerUp(e) {
      if (!dragging) return;
      dragging = false;
      track.style.transition = "";
      var dx = typeof e.clientX === "number" ? e.clientX - startX : moveX;
      if (Math.abs(dx) > 45) slide(dx < 0 ? 1 : -1);
      else place(index, true);
    }
    prev.addEventListener("click", function () { slide(-1); });
    next.addEventListener("click", function () { slide(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); slide(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); slide(-1); }
    });
    track.addEventListener("pointerdown", pointerDown);
    track.addEventListener("pointermove", pointerMove);
    win.addEventListener("pointerup", pointerUp);
    win.addEventListener("pointercancel", pointerUp);
    function onResize() {
      var m = win.matchMedia && win.matchMedia("(max-width:900px)").matches ? 1 : 2;
      if (m !== lastPer) build();
      else {
        measure();
        place(index, false);
      }
    }
    win.addEventListener("resize", onResize);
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
    qp.push("hide_event_type_details=1", "background_color=F7F5EF", "text_color=222222", "primary_color=1F2E44");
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
      box.innerHTML = "";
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
    var busy = false;
    el.addEventListener("click", function (e) {
      if (el.tagName === "A") e.preventDefault();
      if (busy) return;
      busy = true;
      loadCalendly().then(function () {
        window.Calendly.initPopupWidget({ url: calUrl() });
        busy = false;
      }).catch(function () {
        busy = false;
        window.location.href = SITE.calendlyEvent || SITE.calendly;
      });
    });
  });

  applyBindings();
})();

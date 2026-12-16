/* =========================================================
   Joneydee Sison — Portfolio behaviour
   - Builds the Selected Work sliders from projects.js
   - Autoplays the most visible video (muted) while scrolling
   - Lazy-loads videos, custom controls with a timeline, contact form
   ========================================================= */
(function () {
  "use strict";

  var VIDEO_DIR = "videos/";
  var POSTER_DIR = "posters/";
  var data = window.PORTFOLIO || [];
  var REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Headline: reveal word by word on load */
  var headline = document.querySelector(".intro__headline");
  if (headline && !REDUCED) {
    var wi = 0;
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span");
            w.className = "word";
            w.style.setProperty("--wi", wi++);
            w.textContent = part;
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { split(n); }
      });
    })(headline);
    headline.classList.add("is-split");
  }

  var ICONS = {
    play: '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    pause: '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" fill="currentColor"/></svg>',
    muted: '<svg class="i-muted" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sound: '<svg class="i-sound" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ratioCss(r) { return (r || "16:9").replace(":", " / "); }
  function isVertical(r) { var p = (r || "16:9").split(":"); return +p[0] < +p[1]; }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function fmt(t) {
    if (!isFinite(t)) return "0:00";
    t = Math.floor(t);
    var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    return (h ? h + ":" + pad(m) : m) + ":" + pad(s);
  }

  /* ---------------- Build the work sliders ---------------- */
  var list = document.getElementById("work-list");
  var index = document.getElementById("work-index");

  function playerHTML(v) {
    var label = v.tags.join(" · ");
    return (
      '<div class="player is-paused" style="--ratio:' + ratioCss(v.ratio) + '">' +
        '<img class="player__poster" src="' + POSTER_DIR + v.file + '.jpg" alt="" loading="lazy" decoding="async">' +
        '<video muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback ' +
          'controlslist="nodownload noplaybackrate noremoteplayback" data-src="' + VIDEO_DIR + v.file + '.mp4" ' +
          'aria-label="' + esc(label) + '"></video>' +
        '<div class="player__shield" aria-hidden="true"></div>' +
        '<button class="player__center" type="button" aria-label="Play video">' + ICONS.play + '</button>' +
        '<span class="player__loading" aria-hidden="true"></span>' +
        '<div class="player__bar">' +
          '<input class="player__seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Seek">' +
          '<div class="player__row">' +
            '<button class="pbtn pbtn--play" type="button" aria-label="Play or pause">' + ICONS.play + ICONS.pause + '</button>' +
            '<button class="pbtn pbtn--mute" type="button" aria-label="Turn sound on or off">' + ICONS.muted + ICONS.sound + '</button>' +
            '<span class="player__time"><span class="t-cur">0:00</span> / <span class="t-dur">0:00</span></span>' +
            '<span class="player__spacer"></span>' +
            '<button class="pbtn pbtn--full" type="button" aria-label="Full screen">' + ICONS.full + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="player__progress" aria-hidden="true"><i></i></div>' +
      '</div>'
    );
  }

  data.forEach(function (cat, ci) {
    var num = pad(ci + 1);
    index.insertAdjacentHTML("beforeend", '<a href="#' + cat.id + '"><span>' + num + "</span>" + esc(cat.title) + "</a>");

    var vids = cat.videos || [];
    var anyV = vids.some(function (v) { return isVertical(v.ratio); });
    var allV = vids.every(function (v) { return isVertical(v.ratio); });
    var rowClass = allV ? "row--v" : anyV ? "row--mix" : "row--h";

    var slides = vids.map(function (v, i) {
      return '<li class="slide ' + (isVertical(v.ratio) ? "slide--v" : "slide--h") + '" style="--ratio:' + ratioCss(v.ratio) + '" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + vids.length + '">' +
        '<p class="slide__tags">' + v.tags.map(esc).join(" · ") + "</p>" +
        playerHTML(v) +
        "</li>";
    }).join("");

    var dots = vids.map(function (v, i) {
      return '<button class="dot-btn" type="button" data-i="' + i + '" aria-label="Go to video ' + (i + 1) + '"></button>';
    }).join("");

    list.insertAdjacentHTML("beforeend",
      '<section class="category" id="' + cat.id + '" aria-labelledby="' + cat.id + '-title">' +
        '<header class="category__head reveal">' +
          '<span class="category__num">' + num + "</span>" +
          '<div><h3 class="category__title" id="' + cat.id + '-title">' + esc(cat.title) + "</h3>" +
          (cat.blurb ? '<p class="category__blurb">' + esc(cat.blurb) + "</p>" : "") + "</div>" +
          '<div class="slider__nav">' +
            '<span class="slider__count"><b class="s-cur">01</b> / ' + pad(vids.length) + "</span>" +
            '<button class="snav snav--prev" type="button" aria-label="Previous video">' + ICONS.prev + "</button>" +
            '<button class="snav snav--next" type="button" aria-label="Next video">' + ICONS.next + "</button>" +
          "</div>" +
        "</header>" +
        '<div class="slider ' + rowClass + ' reveal" aria-roledescription="carousel" aria-label="' + esc(cat.title) + ' videos">' +
          '<ul class="slider__track">' + slides + "</ul>" +
          '<div class="slider__dots">' + dots + "</div>" +
        "</div>" +
      "</section>");
  });

  /* ---------------- Sliders ---------------- */
  document.querySelectorAll(".category").forEach(function (sec) {
    var track = sec.querySelector(".slider__track");
    var slides = Array.prototype.slice.call(track.children);
    var dots = Array.prototype.slice.call(sec.querySelectorAll(".dot-btn"));
    var prev = sec.querySelector(".snav--prev");
    var next = sec.querySelector(".snav--next");
    var cur = sec.querySelector(".s-cur");

    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      track.scrollTo({ left: s.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0), behavior: "smooth" });
    }
    function activeIndex() {
      var left = track.scrollLeft, best = 0, bestD = Infinity;
      var pl = parseFloat(getComputedStyle(track).paddingLeft || 0);
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - track.offsetLeft - pl - left);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    }
    function update() {
      var i = activeIndex();
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (atEnd) i = slides.length - 1;
      dots.forEach(function (d, k) { d.classList.toggle("is-active", k === i); d.setAttribute("aria-current", k === i ? "true" : "false"); });
      cur.textContent = pad(i + 1);
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = atEnd;
    }
    prev.addEventListener("click", function () { goTo(activeIndex() - 1); });
    next.addEventListener("click", function () { goTo(activeIndex() + 1); });
    dots.forEach(function (d) { d.addEventListener("click", function () { goTo(+d.dataset.i); }); });
    // Focus effect: slides fully in view are bright, partly hidden ones dim and shrink a little
    var fx = 0;
    function focusFx() {
      fx = 0;
      var tr = track.getBoundingClientRect();
      slides.forEach(function (s) {
        var r = s.getBoundingClientRect();
        var shown = Math.max(0, Math.min(r.right, tr.right) - Math.max(r.left, tr.left));
        var v = r.width ? Math.min(1, shown / r.width) : 1;
        v = Math.round(Math.min(1, v * 1.15) * 100) / 100;
        s.style.setProperty("--vis", v);
      });
    }
    function queueFx() { if (!fx) fx = requestAnimationFrame(focusFx); }

    var t;
    track.addEventListener("scroll", function () { queueFx(); clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
    window.addEventListener("resize", function () { update(); queueFx(); });
    update();
    focusFx();

    /* Mouse press-and-drag scrolling with glide + snap (touch already swipes natively) */
    var drag = null, moved = false, glide = 0;
    function nearestToVelocity(v) {
      var i = activeIndex();
      var pl = parseFloat(getComputedStyle(track).paddingLeft || 0);
      var base = slides[i].offsetLeft - track.offsetLeft - pl;
      if (v > 0.25 && base < track.scrollLeft - 2) i++;
      else if (v < -0.25 && base > track.scrollLeft + 2) i--;
      return i;
    }
    function settle(v) {
      // glide a little with the release speed, then snap to the nearest video
      var speed = v * 16;
      function step() {
        speed *= 0.92;
        track.scrollLeft += speed;
        if (Math.abs(speed) > 0.6 && !(REDUCED)) { glide = requestAnimationFrame(step); }
        else {
          glide = 0;
          goTo(nearestToVelocity(v));
          setTimeout(function () { track.classList.remove("is-free"); }, 450);
        }
      }
      if (REDUCED) speed = 0;
      glide = requestAnimationFrame(step);
    }
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest(".player__bar, button, a, input")) return;
      cancelAnimationFrame(glide);
      drag = { x: e.clientX, left: track.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0, id: e.pointerId };
      moved = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        track.classList.add("is-dragging", "is-free");
        try { track.setPointerCapture(drag.id); } catch (err) {}
      }
      if (!moved) return;
      e.preventDefault();
      track.scrollLeft = drag.left - dx;
      var now = performance.now(), dt = Math.max(1, now - drag.lastT);
      drag.v = 0.7 * drag.v + 0.3 * (-(e.clientX - drag.lastX) / dt);
      drag.lastX = e.clientX; drag.lastT = now;
    });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      var wasMoved = moved, v = drag.v;
      if (performance.now() - drag.lastT > 90) v = 0; // held still before letting go
      drag = null;
      track.classList.remove("is-dragging");
      if (wasMoved) settle(v);
    }
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    // A drag must not count as a click (so it never pauses/plays the video)
    track.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });

  /* "Drag" cursor circle over sliders (mouse devices only) */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var cursor = document.createElement("div");
    cursor.className = "drag-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = "<span>Drag</span>";
    document.body.appendChild(cursor);
    var cx = 0, cy = 0, tx = 0, ty = 0, craf = 0;
    function moveCursor() {
      cx += (tx - cx) * 0.25; cy += (ty - cy) * 0.25;
      cursor.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      craf = (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) ? requestAnimationFrame(moveCursor) : 0;
    }
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      var over = e.target.closest && e.target.closest(".slider__track");
      var onControl = e.target.closest && e.target.closest(".player__bar, button, a, input");
      var show = !!over && !onControl;
      if (show && !cursor.classList.contains("is-on")) { cx = tx; cy = ty; }
      cursor.classList.toggle("is-on", show);
      cursor.classList.toggle("is-down", show && document.querySelector(".slider__track.is-dragging") !== null);
      if (!craf) craf = requestAnimationFrame(moveCursor);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { cursor.classList.remove("is-on"); });
    document.addEventListener("pointerup", function () { cursor.classList.remove("is-down"); });
  }

  /* ---------------- Player logic ---------------- */
  var players = [];
  var current = null;          // player currently playing
  var userPaused = new WeakSet();
  var soundOn = null;          // player the visitor unmuted

  function Player(el) {
    this.el = el;
    this.video = el.querySelector("video");
    this.bar = el.querySelector(".player__progress i");
    this.seek = el.querySelector(".player__seek");
    this.tCur = el.querySelector(".t-cur");
    this.tDur = el.querySelector(".t-dur");
    this.ratio = 0;
    this.loaded = false;
    this.seeking = false;
    var self = this, v = this.video;

    el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    v.addEventListener("playing", function () { el.classList.add("is-playing", "has-started"); el.classList.remove("is-paused", "is-waiting", "is-blocked"); });
    v.addEventListener("pause", function () { el.classList.remove("is-playing"); el.classList.add("is-paused"); });
    v.addEventListener("waiting", function () { el.classList.add("is-waiting"); });
    v.addEventListener("canplay", function () { el.classList.remove("is-waiting"); });
    v.addEventListener("loadedmetadata", function () { self.tDur.textContent = fmt(v.duration); });
    v.addEventListener("timeupdate", function () {
      if (!v.duration) return;
      var p = v.currentTime / v.duration;
      self.bar.style.width = (p * 100) + "%";
      self.tCur.textContent = fmt(v.currentTime);
      if (!self.seeking) { self.seek.value = Math.round(p * 1000); self.paintSeek(); }
    });

    // Timeline: drag or tap to jump to any moment
    function seekTo() {
      self.load();
      var go = function () {
        if (v.duration) {
          v.currentTime = (self.seek.value / 1000) * v.duration;
          self.tCur.textContent = fmt(v.currentTime);
        }
      };
      if (v.readyState >= 1) go(); else v.addEventListener("loadedmetadata", go, { once: true });
      self.paintSeek();
    }
    this.seek.addEventListener("pointerdown", function (e) { e.stopPropagation(); self.seeking = true; });
    this.seek.addEventListener("input", seekTo);
    this.seek.addEventListener("change", function () { seekTo(); self.seeking = false; });
    this.seek.addEventListener("pointerup", function () { self.seeking = false; });
    this.seek.addEventListener("click", function (e) { e.stopPropagation(); });

    // Touch: first tap shows the controls, a second tap plays/pauses
    var lastPointer = "mouse", hideT;
    el.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType; });
    function showUI() {
      el.classList.add("show-ui");
      clearTimeout(hideT);
      hideT = setTimeout(function () { el.classList.remove("show-ui"); }, 3000);
    }
    el.querySelector(".player__bar").addEventListener("pointerdown", showUI);
    el.querySelector(".player__shield").addEventListener("click", function () {
      if (lastPointer === "touch" && !el.classList.contains("show-ui")) { showUI(); return; }
      showUI();
      self.toggle();
    });
    el.querySelector(".pbtn--play").addEventListener("click", function (e) { e.stopPropagation(); self.toggle(); });
    el.querySelector(".player__center").addEventListener("click", function () { self.play(true); });
    el.querySelector(".pbtn--mute").addEventListener("click", function (e) { e.stopPropagation(); self.toggleSound(); });
    el.querySelector(".pbtn--full").addEventListener("click", function (e) { e.stopPropagation(); self.fullscreen(); });
  }
  Player.prototype.paintSeek = function () {
    this.seek.style.setProperty("--p", (this.seek.value / 10) + "%");
  };
  Player.prototype.load = function () {
    if (this.loaded) return;
    this.loaded = true;
    this.video.src = this.video.dataset.src;
    this.video.preload = "metadata";
  };
  Player.prototype.play = function (byUser) {
    var self = this;
    if (byUser) userPaused.delete(this);
    this.load();
    if (current && current !== this) current.pause();
    current = this;
    var pr = this.video.play();
    if (pr && pr.catch) pr.catch(function (err) {
      if (err && err.name === "NotAllowedError") { self.el.classList.add("is-blocked"); return; }
      self.video.addEventListener("canplay", function () {
        if (current === self && self.video.paused) self.video.play().catch(function () { self.el.classList.add("is-blocked"); });
      }, { once: true });
    });
  };
  Player.prototype.pause = function () { this.video.pause(); };
  Player.prototype.toggle = function () {
    if (this.video.paused) { this.play(true); }
    else { userPaused.add(this); this.pause(); }
  };
  Player.prototype.toggleSound = function () {
    var v = this.video;
    if (v.muted) {
      if (soundOn && soundOn !== this) soundOn.mute();
      v.muted = false; v.volume = 1;
      soundOn = this;
      this.el.classList.add("is-unmuted");
      if (v.paused) this.play(true);
    } else {
      this.mute();
    }
  };
  Player.prototype.mute = function () {
    this.video.muted = true;
    this.el.classList.remove("is-unmuted");
    if (soundOn === this) soundOn = null;
  };
  Player.prototype.fullscreen = function () {
    var v = this.video, el = this.el;
    this.play(true);
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  document.querySelectorAll(".player").forEach(function (el) {
    var p = new Player(el);
    el._player = p;
    players.push(p);
  });

  // Lazy load + visibility (works for vertical page scroll and sideways slider scroll)
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target._player.load(); near.unobserve(e.target); }
      });
    }, { rootMargin: "300px 0px" });

    var thresholds = [];
    for (var t = 0; t <= 20; t++) thresholds.push(t / 20);
    var vis = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target._player.ratio = e.isIntersecting ? e.intersectionRatio : 0; });
      pickActive();
    }, { threshold: thresholds });

    players.forEach(function (p) { near.observe(p.el); vis.observe(p.el); });
  } else {
    players.forEach(function (p) { p.load(); });
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pickTimer = null;
  function pickActive() {
    clearTimeout(pickTimer);
    pickTimer = setTimeout(function () {
      var best = null;
      players.forEach(function (p) {
        if (p.ratio >= 0.6 && (!best || p.ratio > best.ratio)) best = p;
      });
      players.forEach(function (p) {
        if (p !== best && !p.video.paused && p.ratio < 0.35) { p.pause(); if (soundOn === p) p.mute(); }
      });
      if (!best) return;
      // Keep the video the visitor is listening to, while it is still on screen
      if (current && current !== best && !current.video.paused && current.ratio >= 0.6 && soundOn === current) return;
      if (current && current !== best) current.pause();
      if (!reduceMotion && !userPaused.has(best) && best.video.paused) best.play(false);
      current = best;
    }, 140);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && current) current.pause();
    else if (!document.hidden) pickActive();
  });

  /* ---------------- Navigation ---------------- */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { toggle.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); }
  });
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the section in view
  if ("IntersectionObserver" in window) {
    var navMap = {};
    links.querySelectorAll("a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
    var idxMap = {};
    index.querySelectorAll("a").forEach(function (a) { idxMap[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        if (navMap[id]) { Object.keys(navMap).forEach(function (k) { navMap[k].classList.toggle("is-active", k === id); }); }
        if (idxMap[id]) { Object.keys(idxMap).forEach(function (k) { idxMap[k].classList.toggle("is-active", k === id); }); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "work", "tools", "faq", "contact"].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
    data.forEach(function (c) { spy.observe(document.getElementById(c.id)); });

    // Reveal-on-scroll
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("is-visible");
        rev.unobserve(el);
        // once it has faded in, drop the reveal styles so hover effects respond instantly
        setTimeout(function () { el.classList.remove("reveal", "is-visible"); el.style.removeProperty("--d"); }, 1600);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    // Stagger: items that sit side by side fade up one after another
    document.querySelectorAll(".tools__grid, .intro, .faq__list").forEach(function (g) {
      var k = 0;
      Array.prototype.forEach.call(g.children, function (c) { if (c.classList.contains("reveal")) c.style.setProperty("--d", ((k++ % 4) * 90) + "ms"); });
    });
    document.querySelectorAll(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- FAQ accordion ---------------- */
  document.querySelectorAll(".faq__item").forEach(function (item, i, all) {
    var btn = item.querySelector(".faq__q button");
    btn.addEventListener("click", function () {
      var open = !item.classList.contains("is-open");
      Array.prototype.forEach.call(all, function (o) {
        o.classList.remove("is-open");
        o.querySelector(".faq__q button").setAttribute("aria-expanded", "false");
      });
      if (open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------------- Contact form ---------------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var submit = document.getElementById("form-submit");
  var submitHTML = submit.innerHTML;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll("[required]").forEach(function (f) {
      var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { status.className = "form__status is-err"; status.textContent = "Please fill in your name, a valid email, and a message."; return; }

    submit.disabled = true;
    submit.textContent = "Sending…";
    status.className = "form__status"; status.textContent = "";

    function sendAjax() {
      var body = new FormData(form);
      body.append("_replyto", form.email.value);
      return fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: body
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || String(res.j.success) !== "true") throw new Error((res.j && res.j.message) || "fail");
        });
    }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    // Backup route: a normal form post to FormSubmit (with its own "I'm not a robot" check),
    // which then sends the visitor straight back here. Used only if the quick send fails twice.
    function sendClassic() {
      var cap = form.querySelector('[name="_captcha"]');
      if (cap) cap.parentNode.removeChild(cap);
      var next = form.querySelector('[name="_next"]');
      if (!next) { next = document.createElement("input"); next.type = "hidden"; next.name = "_next"; form.appendChild(next); }
      next.value = location.href.split("#")[0].split("?")[0] + "?sent=1#contact";
      status.className = "form__status"; status.textContent = "One moment, finishing your message…";
      HTMLFormElement.prototype.submit.call(form);
    }

    sendAjax()
      .catch(function (err) {
        if (window.console) console.warn("Contact form, retrying:", err && err.message);
        return wait(1200).then(sendAjax);
      })
      .then(function () {
        status.className = "form__status is-ok";
        status.textContent = "Thanks for reaching out. Your message was sent.";
        form.reset();
        submit.disabled = false; submit.innerHTML = submitHTML;
      })
      .catch(function (err) {
        if (window.console) console.warn("Contact form, using backup route:", err && err.message);
        if (navigator.onLine === false) {
          status.className = "form__status is-err";
          status.innerHTML = 'You seem to be offline. Please try again or <a href="mailto:joneydeesison20@gmail.com" style="text-decoration:underline">email me directly</a>.';
          submit.disabled = false; submit.innerHTML = submitHTML;
          return;
        }
        sendClassic();
      });
  });

  // Back from the backup route
  if (/[?&]sent=1/.test(location.search)) {
    status.className = "form__status is-ok";
    status.textContent = "Thanks for reaching out. Your message was sent.";
    if (history.replaceState) history.replaceState(null, "", location.pathname + "#contact");
  }

  /* ---------------- Discord: copy username ---------------- */
  var dc = document.getElementById("discord-copy");
  if (dc) dc.addEventListener("click", function () {
    var name = dc.dataset.user, hint = dc.querySelector(".copy-hint");
    var done = function () { hint.textContent = "Copied"; dc.classList.add("is-copied"); setTimeout(function () { hint.textContent = "Tap to copy"; dc.classList.remove("is-copied"); }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(name).then(done, function () { window.prompt("Discord username:", name); });
    else window.prompt("Discord username:", name);
  });
})();

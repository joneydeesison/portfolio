/* =========================================================
   Joneydee M. Sison — Portfolio behaviour
   - Builds the Selected Work section from projects.js
   - Autoplays the most visible video (muted) while scrolling
   - Lazy-loads videos, custom controls, tabs, contact form
   ========================================================= */
(function () {
  "use strict";

  var VIDEO_DIR = "videos/";
  var POSTER_DIR = "posters/";
  var data = window.PORTFOLIO || [];

  var ICONS = {
    play: '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    pause: '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" fill="currentColor"/></svg>',
    muted: '<svg class="i-muted" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sound: '<svg class="i-sound" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ratioCss(r) { return (r || "16:9").replace(":", " / "); }
  function isVertical(r) { var p = (r || "16:9").split(":"); return +p[0] < +p[1]; }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---------------- Build the work section ---------------- */
  var list = document.getElementById("work-list");
  var index = document.getElementById("work-index");
  var count = 0;

  function playerHTML(project, video) {
    var ratio = project.ratio;
    return (
      '<div class="player is-paused" style="--ratio:' + ratioCss(ratio) + '">' +
        '<img class="player__poster" src="' + POSTER_DIR + video.file + '.jpg" alt="" loading="lazy" decoding="async">' +
        '<video muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback ' +
          'controlslist="nodownload noplaybackrate noremoteplayback" data-src="' + VIDEO_DIR + video.file + '.mp4" ' +
          'aria-label="' + esc(project.title + (video.label ? " – " + video.label : "")) + '"></video>' +
        '<div class="player__shield" aria-hidden="true"></div>' +
        '<button class="player__center" type="button" aria-label="Play video">' + ICONS.play + '</button>' +
        '<span class="player__loading" aria-hidden="true"></span>' +
        '<div class="player__bar">' +
          '<button class="pbtn pbtn--play" type="button" aria-label="Play or pause">' + ICONS.play + ICONS.pause + '</button>' +
          '<button class="pbtn pbtn--mute" type="button" aria-label="Turn sound on or off">' + ICONS.muted + ICONS.sound + '</button>' +
          '<span class="player__spacer"></span>' +
          '<button class="pbtn pbtn--full" type="button" aria-label="Full screen">' + ICONS.full + '</button>' +
        '</div>' +
        '<div class="player__progress" aria-hidden="true"><i></i></div>' +
      '</div>'
    );
  }

  function tabsHTML(project, pid) {
    if (project.videos.length < 2) return "";
    return (
      '<div class="tabs" role="tablist" aria-label="' + esc(project.title) + ' versions">' +
      project.videos.map(function (v, i) {
        return '<button class="tab" type="button" role="tab" data-i="' + i + '" aria-controls="' + pid + '" aria-selected="' + (i === 0) + '">' + esc(v.label || "Cut " + (i + 1)) + "</button>";
      }).join("") +
      "</div>"
    );
  }

  data.forEach(function (cat, ci) {
    var num = pad(ci + 1);
    index.insertAdjacentHTML("beforeend", '<a href="#' + cat.id + '"><span>' + num + "</span>" + esc(cat.title) + "</a>");

    var shapes = cat.projects.map(function (p) { return isVertical(p.ratio) ? "v" : "h"; });
    var allV = shapes.every(function (s) { return s === "v"; });
    var allH = shapes.every(function (s) { return s === "h"; });
    var feature = cat.projects.length === 1;
    var gridClass = allV ? "grid--vertical" : allH ? "grid--horizontal" : "grid--mixed";

    var html = '<section class="category" id="' + cat.id + '" aria-labelledby="' + cat.id + '-title">' +
      '<header class="category__head reveal">' +
        '<span class="category__num">' + num + "</span>" +
        '<h3 class="category__title" id="' + cat.id + '-title">' + esc(cat.title) + "</h3>" +
        (cat.blurb ? '<p class="category__blurb">' + esc(cat.blurb) + "</p>" : "") +
      "</header>";

    if (feature) {
      var p = cat.projects[0];
      count++;
      var fid = "p" + count;
      html += '<article class="project feature reveal" data-cat="' + ci + '" data-p="0" id="' + fid + '">' +
        playerHTML(p, p.videos[0]) +
        '<div class="feature__body">' +
          '<p class="project__tags">' + pad(count) + " / " + p.tags.map(esc).join(" · ") + "</p>" +
          '<h4 class="project__title">' + esc(p.title) + "</h4>" +
          tabsHTML(p, fid) +
        "</div></article>";
    } else {
      html += '<div class="grid ' + gridClass + '">';
      cat.projects.forEach(function (p, pi) {
        count++;
        var pid = "p" + count;
        var wide = allV && p.videos.length >= 4 && cat.projects.length < 3;
        var label = '<div class="project__label"><b>' + pad(count) + " /</b><span>" + p.tags.map(esc).join(" · ") + "</span></div>";
        html += '<article class="project reveal' + (wide ? " project--wide" : "") + '" data-shape="' + shapes[pi] + '" data-cat="' + ci + '" data-p="' + pi + '" id="' + pid + '">' +
          (wide
            ? '<div class="project__media">' + playerHTML(p, p.videos[0]) + '</div><div class="project__body">' + label + '<h4 class="project__title">' + esc(p.title) + "</h4>" + tabsHTML(p, pid) + "</div>"
            : label + playerHTML(p, p.videos[0]) + '<h4 class="project__title">' + esc(p.title) + "</h4>" + tabsHTML(p, pid)) +
          "</article>";
      });
      html += "</div>";
    }
    html += "</section>";
    list.insertAdjacentHTML("beforeend", html);
  });

  /* ---------------- Player logic ---------------- */
  var players = [];
  var current = null;          // player currently auto-playing
  var userPaused = new WeakSet();
  var soundOn = null;           // player the visitor unmuted

  function Player(el) {
    this.el = el;
    this.video = el.querySelector("video");
    this.poster = el.querySelector(".player__poster");
    this.bar = el.querySelector(".player__progress i");
    this.ratio = 0;
    this.loaded = false;
    var self = this, v = this.video;

    v.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    v.addEventListener("playing", function () { el.classList.add("is-playing", "has-started"); el.classList.remove("is-paused", "is-waiting", "is-blocked"); });
    v.addEventListener("pause", function () { el.classList.remove("is-playing"); el.classList.add("is-paused"); });
    v.addEventListener("waiting", function () { el.classList.add("is-waiting"); });
    v.addEventListener("canplay", function () { el.classList.remove("is-waiting"); });
    v.addEventListener("timeupdate", function () {
      if (v.duration) self.bar.style.width = (v.currentTime / v.duration * 100) + "%";
    });

    el.querySelector(".pbtn--play").addEventListener("click", function (e) { e.stopPropagation(); self.toggle(); });
    el.querySelector(".player__shield").addEventListener("click", function () { self.toggle(); });
    el.querySelector(".player__center").addEventListener("click", function () { self.play(true); });
    el.querySelector(".pbtn--mute").addEventListener("click", function (e) { e.stopPropagation(); self.toggleSound(); });
    el.querySelector(".pbtn--full").addEventListener("click", function (e) { e.stopPropagation(); self.fullscreen(); });
  }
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
      // Interrupted by a source change or still loading: try again once it can play
      self.video.addEventListener("canplay", function retry() {
        self.video.removeEventListener("canplay", retry);
        if (current === self && self.video.paused) self.video.play().catch(function () { self.el.classList.add("is-blocked"); });
      });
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
  Player.prototype.swap = function (video, ratio) {
    var v = this.video, wasMuted = v.muted;
    v.pause();
    this.el.classList.remove("has-started", "is-playing");
    this.bar.style.width = "0";
    this.poster.src = POSTER_DIR + video.file + ".jpg";
    v.dataset.src = VIDEO_DIR + video.file + ".mp4";
    this.loaded = false;
    v.muted = wasMuted;
    this.play(true);
  };

  document.querySelectorAll(".player").forEach(function (el) {
    var p = new Player(el);
    el._player = p;
    players.push(p);
  });

  // Tabs: switch between cuts of the same project
  document.querySelectorAll(".project").forEach(function (card) {
    var project = data[+card.dataset.cat].projects[+card.dataset.p];
    var player = card.querySelector(".player")._player;
    card.querySelectorAll(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        card.querySelectorAll(".tab").forEach(function (t) { t.setAttribute("aria-selected", "false"); });
        tab.setAttribute("aria-selected", "true");
        var vid = project.videos[+tab.dataset.i];
        player.swap(vid, vid.ratio || project.ratio);
      });
    });
  });

  // Lazy load: start fetching videos shortly before they reach the screen
  if ("IntersectionObserver" in window) {
    var near = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target._player.load(); near.unobserve(e.target); }
      });
    }, { rootMargin: "400px 0px" });

    // Visibility: the most visible video plays, everything else pauses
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
        if (p.ratio >= 0.55 && (!best || p.ratio > best.ratio)) best = p;
      });
      // Pause anything that scrolled away
      players.forEach(function (p) {
        if (p !== best && !p.video.paused && p.ratio < 0.3) { p.pause(); if (soundOn === p) p.mute(); }
      });
      if (!best) return;
      if (current && current !== best && !current.video.paused && current.ratio >= 0.55 && soundOn === current) return; // keep the one with sound
      if (current && current !== best) current.pause();
      if (!reduceMotion && !userPaused.has(best) && best.video.paused) best.play(false);
      current = best;
    }, 120);
  }

  // Pause when the tab is hidden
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
    ["about", "work", "tools", "contact"].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
    data.forEach(function (c) { spy.observe(document.getElementById(c.id)); });

    // Reveal-on-scroll
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); rev.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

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

    var body = new FormData(form);
    body.append("_replyto", form.email.value);
    fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
      method: "POST",
      headers: { Accept: "application/json" },
      body: body
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.j.success) !== "true") throw new Error("fail");
        status.className = "form__status is-ok";
        status.textContent = "Thanks for reaching out. Your message was sent.";
        form.reset();
      })
      .catch(function () {
        status.className = "form__status is-err";
        status.innerHTML = 'Your message couldn’t be sent. Please try again or <a href="mailto:joneydeesison20@gmail.com" style="text-decoration:underline">email me directly</a>.';
      })
      .finally(function () { submit.disabled = false; submit.innerHTML = submitHTML; });
  });
})();

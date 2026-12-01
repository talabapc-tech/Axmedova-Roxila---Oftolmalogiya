/* Oftalmologiya RTR — Ko'z harakatlari, kursorga qarovchi animatsiya va video orqa fonlari */
(function () {
  "use strict";
  var uid = 0;
  var mx = window.innerWidth * 0.5, my = window.innerHeight * 0.35;
  var lastMove = Date.now(), idleAngle = 0;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var eyes = [];

  function makeEyeSvg(size, variant) {
    uid++;
    var cid = "eyec-" + uid;
    var gid = "eyeg-" + uid;
    var w = size || 64, h = Math.round(w * 0.62);
    var cls = "eye-svg" + (variant ? " eye-" + variant : "");
    return (
      '<svg class="' + cls + '" data-eye-track="1" viewBox="0 0 120 74" width="' + w + '" height="' + h + '" aria-hidden="true">' +
        '<defs>' +
          '<clipPath id="' + cid + '"><path d="M8 37C24 12 43 6 60 6s36 6 52 31c-16 25-35 31-52 31S24 62 8 37z"/></clipPath>' +
          '<radialGradient id="' + gid + '" cx="45%" cy="40%" r="58%">' +
            '<stop offset="0%" stop-color="#4fd1d9"/>' +
            '<stop offset="55%" stop-color="#0e7c86"/>' +
            '<stop offset="100%" stop-color="#083847"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<path class="eye-sclera" d="M8 37C24 12 43 6 60 6s36 6 52 31c-16 25-35 31-52 31S24 62 8 37z"/>' +
        '<g clip-path="url(#' + cid + ')">' +
          '<g class="eye-iris-g">' +
            '<circle cx="60" cy="37" r="22" fill="url(#' + gid + ')"/>' +
            '<circle cx="60" cy="37" r="18" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.4" stroke-dasharray="2 3.5"/>' +
            '<circle class="eye-pupil" cx="60" cy="37" r="10.5" fill="#061b24"/>' +
            '<circle cx="66.5" cy="30.5" r="3.6" fill="#fff" opacity=".92"/>' +
            '<circle cx="54" cy="43" r="1.7" fill="#fff" opacity=".6"/>' +
          '</g>' +
          '<rect class="eye-lid eye-lid-t" x="0" y="-40" width="120" height="40"/>' +
          '<rect class="eye-lid eye-lid-b" x="0" y="74" width="120" height="40"/>' +
        '</g>' +
        '<path class="eye-rim" d="M8 37C24 12 43 6 60 6s36 6 52 31c-16 25-35 31-52 31S24 62 8 37z"/>' +
      '</svg>'
    );
  }

  function pairHtml(size, label) {
    return '<span class="eye-pair" title="' + (label || "Köz harakati") + '">' + makeEyeSvg(size || 42, "pair") + makeEyeSvg(size || 42, "pair") + '</span>';
  }

  function heroStageHtml() {
    return (
      '<div class="hero-eye-stage" title="Kursorni harakatlantiring · qoraçiq reaksiyasi uçun bosing">' +
        '<span class="optic-ring r1"></span>' +
        '<span class="optic-ring r2"></span>' +
        '<span class="optic-scan"></span>' +
        makeEyeSvg(156, "hero") +
        '<span class="eye-hint">Qoraçiq reaksiyasi</span>' +
      '</div>'
    );
  }

  function videoBgHtml() {
    return (
      '<div class="eye-bg-stage" aria-hidden="true">' +
        '<span class="v-ring vr1"></span>' +
        '<span class="v-ring vr2"></span>' +
        '<span class="v-ring vr3"></span>' +
        '<div class="v-eye ve1">' + makeEyeSvg(88, "bg") + '</div>' +
        '<div class="v-eye ve2">' + makeEyeSvg(72, "bg") + '</div>' +
      '</div>'
    );
  }

  function blinkOne(el) {
    if (!el || el.classList.contains("blinking")) return;
    el.classList.add("blinking");
    setTimeout(function () { el.classList.remove("blinking"); }, 240);
  }

  function reflexOne(el) {
    if (!el) return;
    el.classList.add("reflex");
    blinkOne(el);
    setTimeout(function () { el.classList.remove("reflex"); }, 650);
  }

  function registerEyes() {
    eyes = [];
    var nodes = document.querySelectorAll("[data-eye-track]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var g = el.querySelector(".eye-iris-g");
      if (!g) continue;
      if (!el._eyeBound) {
        el._eyeBound = true;
        el.addEventListener("click", function () { reflexOne(this); });
      }
      eyes.push({ el: el, g: g, cx: 0, cy: 0, max: el.classList.contains("eye-hero") ? 13 : 10 });
    }
  }

  function mountAmbient() {
    if (document.getElementById("eyeAmbient")) return;
    var d = document.createElement("div");
    d.id = "eyeAmbient";
    d.className = "eye-ambient";
    d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<span class="amb-ring a1"></span><span class="amb-ring a2"></span><span class="amb-ring a3"></span>';
    document.body.insertBefore(d, document.body.firstChild);
  }

  function mountBrandEye() {
    var logo = document.querySelector(".brand .logo");
    if (!logo || logo.getAttribute("data-eye-track")) return;
    var wrap = document.createElement("span");
    wrap.className = "brand-eye-wrap";
    wrap.innerHTML = makeEyeSvg(42, "brand");
    logo.parentNode.replaceChild(wrap, logo);
  }

  function bindMediaStage() {
    var vids = document.querySelectorAll(".video-stage video");
    for (var i = 0; i < vids.length; i++) {
      var v = vids[i];
      if (v._eyeVid) continue;
      v._eyeVid = true;
      var card = v.closest(".video-stage");
      v.addEventListener("play", function () { if (card) card.classList.add("playing"); });
      v.addEventListener("pause", function () { if (card) card.classList.remove("playing"); });
      v.addEventListener("ended", function () { if (card) card.classList.remove("playing"); });
    }
    var auds = document.querySelectorAll(".audio-stage audio");
    for (var j = 0; j < auds.length; j++) {
      var a = auds[j];
      if (a._eyeAud) continue;
      a._eyeAud = true;
      var acard = a.closest(".audio-stage");
      a.addEventListener("play", function () { if (acard) acard.classList.add("playing"); });
      a.addEventListener("pause", function () { if (acard) acard.classList.remove("playing"); });
      a.addEventListener("ended", function () { if (acard) acard.classList.remove("playing"); });
    }
  }

  function tick() {
    if (!reduced && eyes.length) {
      var idle = Date.now() - lastMove > 4200;
      if (idle) idleAngle += 0.018;
      for (var i = 0; i < eyes.length; i++) {
        var it = eyes[i];
        var rect = it.el.getBoundingClientRect();
        if (rect.width === 0 || rect.bottom < -40 || rect.top > window.innerHeight + 40) continue;
        var tx = 0, ty = 0;
        if (idle) {
          tx = Math.cos(idleAngle + i * 0.7) * (it.max * 0.45);
          ty = Math.sin(idleAngle * 0.8 + i * 0.5) * (it.max * 0.28);
        } else {
          var ex = rect.left + rect.width / 2;
          var ey = rect.top + rect.height / 2;
          var dx = mx - ex, dy = my - ey;
          var dist = Math.hypot(dx, dy) || 1;
          var factor = Math.min(1, dist / 220);
          tx = (dx / dist) * it.max * factor;
          ty = (dy / dist) * (it.max * 0.62) * factor;
        }
        it.cx += (tx - it.cx) * 0.14;
        it.cy += (ty - it.cy) * 0.14;
        it.g.style.transform = "translate(" + it.cx.toFixed(2) + "px," + it.cy.toFixed(2) + "px)";
      }
    }
    requestAnimationFrame(tick);
  }

  function scheduleBlink() {
    setTimeout(function () {
      if (!reduced && eyes.length && !document.hidden) {
        var idx = Math.floor(Math.random() * eyes.length);
        blinkOne(eyes[idx].el);
        // Agar juft ko'z bo'lsa, ikkalasini birga pirpiratish
        var pair = eyes[idx].el.closest(".eye-pair");
        if (pair) {
          var ps = pair.querySelectorAll("[data-eye-track]");
          for (var i = 0; i < ps.length; i++) blinkOne(ps[i]);
        }
      }
      scheduleBlink();
    }, 2400 + Math.random() * 3400);
  }

  window.addEventListener("pointermove", function (e) {
    mx = e.clientX; my = e.clientY; lastMove = Date.now();
  }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (e.touches && e.touches[0]) { mx = e.touches[0].clientX; my = e.touches[0].clientY; lastMove = Date.now(); }
  }, { passive: true });

  function mount() {
    mountAmbient();
    mountBrandEye();
    registerEyes();
    bindMediaStage();
  }

  window.EYE_FX = {
    eye: makeEyeSvg,
    pair: pairHtml,
    heroStage: heroStageHtml,
    videoBg: videoBgHtml,
    mount: mount
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  requestAnimationFrame(tick);
  scheduleBlink();
})();

(function () {
  "use strict";
  var WA = "https://wa.me/201067763081";
  var AUDIO_SRC = "https://emprator-eg.github.io/wibtik/assets/ai-audio.js";

  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  var btn = document.getElementById("listenBtn");
  if (btn) {
    var icon = document.getElementById("lplay");
    var lbl = document.getElementById("llbl");
    var time = document.getElementById("ltime");
    var bar = document.getElementById("lbar");
    var audio = null;
    var loading = false;

    var fmt = function (t) {
      t = Math.max(0, Math.round(t || 0));
      return "0:" + String(t).padStart(2, "0");
    };

    var paint = function () {
      if (!audio) return;
      var playing = !audio.paused && !audio.ended;
      btn.classList.toggle("playing", playing);
      icon.textContent = playing ? "||" : "\u25B6";
      if (audio.ended) {
        lbl.textContent = "اسمع الشرح"; time.textContent = "0:41"; bar.style.width = "0%";
      } else if (playing) {
        lbl.textContent = "إيقاف مؤقت";
        time.textContent = fmt(audio.currentTime) + " / 0:41";
        bar.style.width = (audio.currentTime / (audio.duration || 41.6)) * 100 + "%";
      } else if (audio.currentTime > 0) {
        lbl.textContent = "كمّل";
        time.textContent = fmt(audio.currentTime) + " / 0:41";
      } else {
        lbl.textContent = "اسمع الشرح"; time.textContent = "0:41"; bar.style.width = "0%";
      }
    };

    ["pointerdown","mousedown","touchstart"].forEach(function(t){
      btn.addEventListener(t, function(e){ e.stopPropagation(); }, {passive:true});
    });

    var make = function () {
      audio = new Audio(window.WIBTIK_AUDIO.src);
      audio.preload = "auto";
      audio.addEventListener("timeupdate", paint);
      audio.addEventListener("play", paint);
      audio.addEventListener("pause", paint);
      audio.addEventListener("ended", paint);
      audio.play().then(paint).catch(function () {
        lbl.textContent = "دوس تاني للتشغيل";
      });
    };

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (audio) {
        if (audio.paused) { audio.play(); } else { audio.pause(); }
        paint();
        return;
      }
      if (window.WIBTIK_AUDIO) { make(); return; }
      if (loading) return;
      loading = true;
      icon.textContent = "...";
      lbl.textContent = "بجهّز الصوت";
      var s = document.createElement("script");
      s.src = AUDIO_SRC;
      s.onload = function () { loading = false; make(); };
      s.onerror = function () {
        loading = false; icon.textContent = "\u25B6";
        lbl.textContent = "الصوت مش متاح دلوقتي";
      };
      document.head.appendChild(s);
    });
  }

  var form = document.getElementById("waForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("cName").value || "").trim();
      var svc = document.getElementById("cSvc").value;
      var msg = (document.getElementById("cMsg").value || "").trim();
      var parts = [];
      parts.push("السلام عليكم عمرو،");
      if (svc) parts.push("محتاج خدمة: " + svc);
      if (msg) parts.push(msg);
      if (name) parts.push("- " + name);
      window.open(WA + "?text=" + encodeURIComponent(parts.join("\n")), "_blank", "noopener");
    });
  }
})();

/* ---------- scroll reveal ---------- */
(function () {
  var els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    for (var i = 0; i < els.length; i++) els[i].classList.add("in");
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ---------- desktop-only parallax on hero art ---------- */
(function () {
  var art = document.querySelector(".hero-visual");
  if (!art || !window.matchMedia("(min-width: 861px)").matches) return;
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = Math.min(window.scrollY, 700);
      art.style.transform = "translateY(" + (y * 0.12) + "px)";
      ticking = false;
    });
  }, { passive: true });
})();

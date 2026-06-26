/* ============================================================
   Fraser Burrard Grouting — site.js
   Small vanilla-JS helpers: icon init, mobile nav toggle,
   contact form validation/success state. No framework runtime.
   ============================================================ */
(function () {
  "use strict";

  // Lucide icons (loaded via CDN script tag in each page <head>)
  document.addEventListener("DOMContentLoaded", function () {
    if (window.lucide) window.lucide.createIcons();
  });

  // Footer copyright year
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("#copyright-year").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });

  // Mobile nav toggle
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close menu when a nav link is clicked (mobile)
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  });

  // Service pill selector (contact page) — keeps a hidden input in sync
  document.addEventListener("DOMContentLoaded", function () {
    var pills = document.querySelectorAll(".pill[data-service]");
    if (!pills.length) return;
    var hidden = document.getElementById("service-needed");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) { p.setAttribute("aria-pressed", "false"); });
        pill.setAttribute("aria-pressed", "true");
        if (hidden) hidden.value = pill.getAttribute("data-service");
      });
    });
  });

  // Contact form — client-side validation + success state swap.
  // Note: this only simulates submission in the browser. For real lead
  // capture, point the <form> action at a form backend (e.g. Formspree,
  // Netlify Forms) or a server endpoint and remove the preventDefault.
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("quote-form");
    if (!form) return;
    var formWrap = document.getElementById("form-wrap");
    var successWrap = document.getElementById("success-wrap");
    var nameOut = document.getElementById("success-name");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("#name");
      if (nameOut) nameOut.textContent = (nameField && nameField.value) ? nameField.value : "there";
      formWrap.hidden = true;
      successWrap.hidden = false;
      successWrap.focus();
    });

    var resetBtn = document.getElementById("submit-another");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        successWrap.hidden = true;
        formWrap.hidden = false;
        var pills = document.querySelectorAll(".pill[data-service]");
        pills.forEach(function (p, i) { p.setAttribute("aria-pressed", i === 0 ? "true" : "false"); });
        var hidden = document.getElementById("service-needed");
        if (hidden && pills.length) hidden.value = pills[0].getAttribute("data-service");
      });
    }
  });

  // Intro spray animation (home page only) — a grout hose swings into
  // frame and sprays foam across the screen on first load, then fades
  // to reveal the hero. Skips for reduced-motion users and only plays
  // once per browser session so repeat visits/navigations aren't slowed.
  document.addEventListener("DOMContentLoaded", function () {
    var overlay = document.getElementById("intro-spray");
    if (!overlay) return;

    var reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var alreadyPlayed = false;
    try { alreadyPlayed = sessionStorage.getItem("fbgIntroPlayed") === "1"; } catch (e) {}

    if (reduceMotion || alreadyPlayed) {
      overlay.classList.add("is-done");
      return;
    }

    document.body.classList.add("intro-spray-lock");
    overlay.classList.add("is-active");

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      overlay.classList.add("is-leaving");
      document.body.classList.remove("intro-spray-lock");
      window.setTimeout(function () { overlay.classList.add("is-done"); }, 600);
      try { sessionStorage.setItem("fbgIntroPlayed", "1"); } catch (e) {}
    }

    var skipBtn = overlay.querySelector(".intro-spray__skip");
    if (skipBtn) skipBtn.addEventListener("click", finish);

    window.setTimeout(finish, 2200);
  });
})();

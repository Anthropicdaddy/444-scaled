/* ============ 444.Scaled — interactions ============ */
(function () {
  "use strict";

  // Year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
      });
    });
  }

  // Scroll reveal
  var revealTargets = document.querySelectorAll(
    ".card, .route, .work-tile, .stat, .contact-form, .about-grid > div, .section h2, .section-lede"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Work filters (visual only for now)
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
    });
  });

  // Contact form (front-end only until backend is wired)
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.classList.remove("is-error");

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !message) {
        note.textContent = "Please fill in name, email and your message.";
        note.classList.add("is-error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = "That email doesn't look right — check it and try again.";
        note.classList.add("is-error");
        return;
      }

      // Store locally until a real endpoint exists
      try {
        var leads = JSON.parse(localStorage.getItem("444scaled_leads") || "[]");
        leads.push({
          name: name,
          email: email,
          route: form.route.value,
          message: message,
          at: new Date().toISOString()
        });
        localStorage.setItem("444scaled_leads", JSON.stringify(leads));
      } catch (err) { /* storage unavailable — still confirm */ }

      note.textContent = "Thanks " + name.split(" ")[0] + " — message received. We'll be in touch shortly.";
      form.reset();
    });
  }

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 8 ? "0 8px 30px rgba(13,15,20,0.07)" : "none";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function () {
    var open = mobileMenu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var answer = item.querySelector(".faq-a");
    var inner = item.querySelector(".faq-a-inner");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          openItem.querySelector(".faq-a").style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = inner.offsetHeight + 20 + "px";
      }
    });
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  var submitBtn = form.querySelector(".submit-btn");

  var requiredFields = ["nombre", "negocio", "email", "mensaje"];

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateField(field) {
    var wrapper = field.closest(".field");
    var value = field.value.trim();
    var valid = true;

    if (field.hasAttribute("required") && value === "") valid = false;
    if (field.type === "email" && value !== "" && !isValidEmail(value)) valid = false;
    if (field.type === "tel" && value !== "" && !/^[+\d\s()-]{6,}$/.test(value)) valid = false;

    wrapper.classList.toggle("error", !valid);
    return valid;
  }

  form.querySelectorAll("input, textarea, select").forEach(function (field) {
    field.addEventListener("blur", function () { validateField(field); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var allValid = true;
    form.querySelectorAll("input, textarea").forEach(function (field) {
      if (field.hasAttribute("required") || field.value.trim() !== "") {
        if (!validateField(field)) allValid = false;
      }
    });
    if (!allValid) {
      var firstError = form.querySelector(".field.error input, .field.error textarea");
      if (firstError) firstError.focus();
      return;
    }

    submitBtn.classList.add("sending");
    submitBtn.disabled = true;

    // Simulación de envío. Sustituir por una llamada real (fetch a un backend,
    // formulario de terceros, o envío por email) cuando esté disponible.
    setTimeout(function () {
      submitBtn.classList.remove("sending");
      submitBtn.disabled = false;
      form.classList.add("hidden");
      success.classList.add("show");
    }, 1200);
  });
})();

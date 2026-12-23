/**
 * InnovAI Landing Page Micro-Interactions
 * - Scroll-reveal via IntersectionObserver
 * - Bento card mouse spotlight tracking
 * - Logo 3D micro-tilt
 * - Navbar scrolled state
 */
(function () {
  "use strict";

  // 1. Navbar scroll elevation
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const updateNavbar = () => {
      if (window.scrollY > 24) {
        navbar.classList.add("navbar-scrolled");
      } else {
        navbar.classList.remove("navbar-scrolled");
      }
    };
    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();
  }

  // 2. Scroll-Reveal animations
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 3. Bento Card Spotlight Hover
  const spotlightCards = document.querySelectorAll("[data-spotlight]");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      card.classList.add("spotlight-active");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("spotlight-active");
    });
  });

  // 4. Logo 3D Micro-Tilt
  const logoWrap = document.querySelector("[data-tilt-logo]");
  if (logoWrap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    logoWrap.addEventListener("mousemove", (e) => {
      const rect = logoWrap.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-dy * 12).toFixed(2);
      const rotateY = (dx * 12).toFixed(2);
      logoWrap.style.transform = "perspective(500px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.03)";
    });

    logoWrap.addEventListener("mouseleave", () => {
      logoWrap.style.transform = "perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }

  // 5. Smooth scroll for anchor cues
  document.querySelectorAll("[data-smooth-scroll]").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
})();

/* =========================================================
   Editable site settings
   Update brand name, WhatsApp, and Email here first.
   ========================================================= */
const SITE_CONFIG = {
  brandName: "HuniCraft Realty & Design",
  whatsappLink: "https://wa.link/jllvdx",
  email: "paulseng589@gmail.com"
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  setupMobileMenu();
  setupFaqAccordion();
  setupRevealAnimation();
});

function applySiteConfig() {
  document.querySelectorAll("[data-brand]").forEach((item) => {
    item.textContent = SITE_CONFIG.brandName;
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = SITE_CONFIG.whatsappLink;
  });

  document.querySelectorAll("[data-email-link]").forEach((link) => {
    link.href = `mailto:${SITE_CONFIG.email}`;
    link.textContent = SITE_CONFIG.email;
  });
}

function setupMobileMenu() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
      });

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

function setupRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

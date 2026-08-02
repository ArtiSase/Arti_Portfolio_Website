/* =============================================
   ARTI PORTFOLIO — script.js
   Features: Dark/Light Mode, Typed Text,
   Scroll Reveal, Skill Bars, Smooth Scroll,
   Navbar, Contact Form, Scroll-to-Top
   ============================================= */

"use strict";

/* =============================================
   DARK / LIGHT MODE TOGGLE
   ============================================= */
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const html = document.documentElement;

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  if (theme === "dark") {
    themeIcon.className = "fas fa-moon";
  } else {
    themeIcon.className = "fas fa-sun";
  }
  localStorage.setItem("portfolio-theme", theme);
}

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* =============================================
   NAVBAR SCROLL BEHAVIOR & ACTIVE LINK
   ============================================= */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

function updateNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

function updateActiveLink() {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", () => {
  updateNavbar();
  updateActiveLink();
});

updateNavbar();
updateActiveLink();

/* =============================================
   HAMBURGER MENU (MOBILE)
   ============================================= */
const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinksContainer.classList.toggle("open");
});

// Close menu when a link is clicked
navLinksContainer.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinksContainer.classList.remove("open");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove("active");
    navLinksContainer.classList.remove("open");
  }
});

/* =============================================
   TYPING ANIMATION
   ============================================= */
const typedText = document.getElementById("typed-text");
const words = [
  "Java Full Stack Developer",
  "Spring Boot Enthusiast",
  "Backend Engineer",
  "REST API Developer",
  "Problem Solver",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 120;
let deletingDelay = 60;
let pauseDelay = 2000;

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typedText.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(type, pauseDelay);
      return;
    }
  } else {
    typedText.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  const delay = isDeleting ? deletingDelay : typingDelay;
  setTimeout(type, delay);
}

// Start typing after a short delay
setTimeout(type, 800);

/* =============================================
   SCROLL REVEAL ANIMATION
   ============================================= */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -60px 0px",
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* =============================================
   SKILL BAR ANIMATION
   ============================================= */
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute("data-width");
        setTimeout(() => {
          fill.style.width = width + "%";
        }, 200);
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.3 }
);

skillFills.forEach((fill) => skillObserver.observe(fill));

/* =============================================
   SCROLL TO TOP BUTTON
   ============================================= */
const scrollTopBtn = document.getElementById("scroll-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =============================================
   CONTACT FORM HANDLING
   ============================================= */
const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simple validation
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email-input").value.trim();
  const subject = document.getElementById("contact-subject").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  if (!name || !email || !subject || !message) {
    shakeForm();
    return;
  }

  if (!isValidEmail(email)) {
    document
      .getElementById("contact-email-input")
      .parentElement.style.borderColor = "red";
    return;
  }

  // Simulate sending
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    formSuccess.classList.add("show");
    contactForm.reset();

    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled = false;
      formSuccess.classList.remove("show");
    }, 4000);
  }, 1500);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm() {
  contactForm.style.animation = "shake 0.4s ease";
  setTimeout(() => {
    contactForm.style.animation = "";
  }, 400);
}

/* =============================================
   PROFILE IMAGE FALLBACK (SVG AVATAR)
   ============================================= */
function generateAvatarSVG() {
  return `data:image/svg+xml;base64,${btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0a1640"/>
          <stop offset="100%" style="stop-color:#1a2e6e"/>
        </linearGradient>
        <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4f9ef8"/>
          <stop offset="100%" style="stop-color:#a855f7"/>
        </linearGradient>
        <clipPath id="circle">
          <circle cx="150" cy="150" r="150"/>
        </clipPath>
      </defs>
      <circle cx="150" cy="150" r="150" fill="url(#bg)"/>
      <!-- Body -->
      <ellipse cx="150" cy="270" rx="75" ry="60" fill="url(#accent)" opacity="0.8"/>
      <!-- Neck -->
      <rect x="135" y="195" width="30" height="30" rx="8" fill="#f8c9a0"/>
      <!-- Head -->
      <ellipse cx="150" cy="170" rx="52" ry="58" fill="#f8c9a0"/>
      <!-- Hair -->
      <ellipse cx="150" cy="125" rx="56" ry="38" fill="#2c1810"/>
      <rect x="94" y="130" width="20" height="55" rx="10" fill="#2c1810"/>
      <rect x="186" y="130" width="20" height="55" rx="10" fill="#2c1810"/>
      <!-- Eyes -->
      <ellipse cx="133" cy="168" rx="7" ry="8" fill="white"/>
      <ellipse cx="167" cy="168" rx="7" ry="8" fill="white"/>
      <circle cx="135" cy="169" r="4" fill="#1a0a0a"/>
      <circle cx="169" cy="169" r="4" fill="#1a0a0a"/>
      <circle cx="136" cy="167" r="1.5" fill="white"/>
      <circle cx="170" cy="167" r="1.5" fill="white"/>
      <!-- Nose -->
      <ellipse cx="150" cy="182" rx="4" ry="3" fill="#e8b090" opacity="0.6"/>
      <!-- Smile -->
      <path d="M 138 192 Q 150 202 162 192" fill="none" stroke="#c0886a" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Eyebrows -->
      <path d="M 124 158 Q 133 154 142 158" fill="none" stroke="#2c1810" stroke-width="3" stroke-linecap="round"/>
      <path d="M 158 158 Q 167 154 176 158" fill="none" stroke="#2c1810" stroke-width="3" stroke-linecap="round"/>
      <!-- Jacket/Collar -->
      <path d="M 90 240 L 115 210 L 150 225 L 185 210 L 210 240 Z" fill="#1a3a6e"/>
      <!-- Shirt -->
      <rect x="130" y="215" width="40" height="25" fill="white" opacity="0.9"/>
    </svg>
  `)}`;
}

// Apply fallback to all profile images
window.addEventListener("load", () => {
  const profileImages = document.querySelectorAll(
    ".hero-image, .about-image, #hero-img"
  );
  profileImages.forEach((img) => {
    img.addEventListener("error", function () {
      this.src = generateAvatarSVG();
    });
    // If already broken
    if (img.complete && img.naturalHeight === 0) {
      img.src = generateAvatarSVG();
    }
  });
});

/* =============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* =============================================
   ANIMATE COUNTER STATS ON HERO
   ============================================= */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + "+";
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + "+";
    }
  }, 16);
}

// Observe hero stats
const heroSection = document.getElementById("home");
let statsAnimated = false;

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        const statNumbers = document.querySelectorAll(".stat-number");
        const targets = [3, 5, 1];
        statNumbers.forEach((el, i) => {
          setTimeout(() => animateCounter(el, targets[i]), i * 200);
        });
      }
    });
  },
  { threshold: 0.5 }
);

if (heroSection) statsObserver.observe(heroSection);

/* =============================================
   HOVER PARALLAX EFFECT ON HERO IMAGE
   ============================================= */
const heroImageWrap = document.querySelector(".hero-image-wrap");
if (heroImageWrap) {
  heroImageWrap.addEventListener("mousemove", (e) => {
    const rect = heroImageWrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    heroImageWrap.style.transform = `perspective(800px) rotateY(${x * 0.3}deg) rotateX(${-y * 0.3}deg)`;
  });
  heroImageWrap.addEventListener("mouseleave", () => {
    heroImageWrap.style.transform = "";
  });
}

/* =============================================
   SHAKE KEYFRAME (Injected via JS)
   ============================================= */
const style = document.createElement("style");
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-10px); }
    40% { transform: translateX(10px); }
    60% { transform: translateX(-8px); }
    80% { transform: translateX(8px); }
  }
`;
document.head.appendChild(style);

/* =============================================
   GLOWING CURSOR TRAIL EFFECT (Subtle)
   ============================================= */
const trail = document.createElement("div");
trail.style.cssText = `
  position: fixed;
  width: 20px; height: 20px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(79,158,248,0.35) 0%, transparent 70%);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s ease;
  mix-blend-mode: screen;
`;
document.body.appendChild(trail);

let trailX = 0, trailY = 0;
document.addEventListener("mousemove", (e) => {
  trailX = e.clientX;
  trailY = e.clientY;
  trail.style.left = trailX + "px";
  trail.style.top = trailY + "px";
});

console.log(
  "%c👋 Hi! This portfolio was built with ❤️ for Arti.",
  "color: #4f9ef8; font-size: 16px; font-weight: bold;"
);
console.log(
  "%c🔧 Stack: HTML + CSS + JavaScript | Theme: Dark Blue & White",
  "color: #a855f7; font-size: 12px;"
);

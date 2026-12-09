/**
 * TOUR PENUJAK - Reusable Layout Components (Navbar, Footer, Floating WhatsApp, Toast)
 */

import { getLang, setLang, applyTranslations, t } from "../translations/dictionary.js";
import { getSiteSettings, getSiteContent } from "../services/site-service.js";
import { auth, isFirebaseConfigured } from "../firebase/config.js";
import { getDocument } from "../firebase/firestore.js";
import { getDashboardUrl } from "../firebase/auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

export function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

function getLogoSvg() {
  return `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </svg>
  `;
}

export async function initLayout(activePage = "home", basePath = "") {
  const [{ configured, data: settings }, content] = await Promise.all([
    getSiteSettings(),
    getSiteContent()
  ]);
  const currentLang = getLang();
  document.documentElement.lang = currentLang;

  const navbarEl = document.getElementById("app-navbar");
  if (navbarEl) {
    const logoHtml = settings.logoUrl
      ? `<img src="${settings.logoUrl}" alt="${settings.brandName}" class="navbar__logo">`
      : `<span class="navbar__logo">${getLogoSvg()}</span>`;

    navbarEl.innerHTML = `
      <header class="navbar" id="main-navbar">
        <div class="container navbar__inner">
          <a href="${basePath}index.html" class="navbar__brand">
            ${logoHtml}
            <span>${settings.brandName}</span>
          </a>

          <nav class="navbar__menu" id="navbar-menu" aria-label="Main Navigation">
            <a href="${basePath}index.html" class="navbar__link ${activePage === "home" ? "active" : ""}" data-i18n="nav_home">Home</a>
            <a href="${basePath}about.html" class="navbar__link ${activePage === "about" ? "active" : ""}" data-i18n="nav_about">About Us</a>
            <a href="${basePath}rental.html" class="navbar__link ${activePage === "rental" ? "active" : ""}" data-i18n="nav_rental">Rental</a>
            <a href="${basePath}destinations.html" class="navbar__link ${activePage === "destinations" ? "active" : ""}" data-i18n="nav_destinations">Destinations</a>
            <a href="${basePath}gallery.html" class="navbar__link ${activePage === "gallery" ? "active" : ""}" data-i18n="nav_gallery">Gallery</a>
            <a href="${basePath}contact.html" class="navbar__link ${activePage === "contact" ? "active" : ""}" data-i18n="nav_contact">Contact</a>
          </nav>

          <div class="navbar__actions">
            <div class="lang-switcher" role="group" aria-label="Language Switcher">
              <button type="button" class="lang-switcher__btn ${currentLang === "id" ? "active" : ""}" data-lang="id">ID</button>
              <button type="button" class="lang-switcher__btn ${currentLang === "en" ? "active" : ""}" data-lang="en">EN</button>
            </div>
            <a href="${basePath}auth/login.html" class="btn btn--outline btn--sm" id="nav-login-btn" data-i18n="nav_login">Login</a>
            <a href="${basePath}auth/register.html" class="btn btn--primary btn--sm" id="nav-register-btn" data-i18n="nav_register">Register</a>
            <button type="button" class="navbar__toggle" id="navbar-toggle" aria-label="Toggle Menu" aria-expanded="false">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  const footerEl = document.getElementById("app-footer");
  if (footerEl) {
    const waText = settings.whatsapp ? settings.whatsapp : "Not configured yet";
    const igRaw = (settings.instagram || "").trim();
    let igUrl = "";
    let igLabel = "";
    if (igRaw) {
      igUrl = igRaw.startsWith("http") ? igRaw : `https://instagram.com/${igRaw.replace(/^@/, "")}`;
      const match = igUrl.match(/instagram\.com\/([^/?#]+)/i);
      igLabel = match ? `@${match[1]}` : (igRaw.startsWith("@") ? igRaw : `@${igRaw}`);
    }
    const igHtml = igUrl
      ? `<a href="${igUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style="display:inline-flex; align-items:center; gap:8px; color:var(--color-accent); font-weight:600;">
           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
             <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
             <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
           </svg>
           <span>${igLabel}</span>
         </a>`
      : `<span>Not configured yet</span>`;
    const emailText = settings.email ? settings.email : "Not configured yet";

    footerEl.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <div class="footer__brand-title">
                ${getLogoSvg()}
                <span>${settings.brandName}</span>
              </div>
              <p class="footer__desc">${settings.tagline}</p>
              <p class="footer__desc">${settings.address}</p>
            </div>

            <div>
              <h3 class="footer__heading" data-i18n="footer_quick_links">Quick Links</h3>
              <ul class="footer__links">
                <li><a href="${basePath}about.html" data-i18n="nav_about">About Us</a></li>
                <li><a href="${basePath}destinations.html" data-i18n="nav_destinations">Destinations</a></li>
                <li><a href="${basePath}gallery.html" data-i18n="nav_gallery">Gallery</a></li>
                <li><a href="${basePath}contact.html" data-i18n="nav_contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__heading" data-i18n="footer_services">Services</h3>
              <ul class="footer__links">
                <li><a href="${basePath}rental.html" data-i18n="nav_rental">Rental</a></li>
                <li><a href="${basePath}customer/bookings.html">My Bookings</a></li>
                <li><a href="${basePath}auth/login.html" data-i18n="nav_login">Login</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer__heading" data-i18n="footer_contact">Contact Info</h3>
              <div class="footer__contact-item">
                <span>📍</span><span>${settings.address}</span>
              </div>
              <div class="footer__contact-item">
                <span>💬</span><span>WhatsApp: ${waText}</span>
              </div>
              <div class="footer__contact-item">
                <span>Instagram:</span>${igHtml}
              </div>
              <div class="footer__contact-item">
                <span>✉️</span><span>Email: ${emailText}</span>
              </div>
            </div>
          </div>

          <div class="footer__bottom">
            <span>&copy; ${new Date().getFullYear()} ${settings.brandName}. <span data-i18n="footer_rights">All Rights Reserved.</span></span>
            <span>Penujak, Praya Barat, Lombok Tengah, NTB</span>
          </div>
        </div>
      </footer>
    `;
  }

  // Floating WhatsApp Button
  const waBtn = document.createElement("a");
  waBtn.className = "whatsapp-float";
  waBtn.setAttribute("aria-label", "Chat on WhatsApp");
  if (settings.whatsapp) {
    let cleanNum = settings.whatsapp.replace(/\D/g, "");
    if (cleanNum.startsWith("0")) {
      cleanNum = "62" + cleanNum.slice(1);
    }
    waBtn.href = `https://wa.me/${cleanNum}`;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
  } else {
    waBtn.href = "contact.html";
    waBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("WhatsApp number is not configured in Firebase yet.", "info");
    });
  }
  waBtn.innerHTML = `
    <span class="whatsapp-float__tooltip" data-i18n="whatsapp_tooltip">Chat with Us</span>
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z"/>
    </svg>
  `;
  document.body.appendChild(waBtn);

  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("navbar-toggle");
  const menuEl = document.getElementById("navbar-menu");
  if (toggleBtn && menuEl) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = menuEl.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Language Switcher
  document.querySelectorAll(".lang-switcher__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLang(lang);
      document.querySelectorAll(".lang-switcher__btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyTranslations();

  // Apply live Firestore content overrides if present
  if (content.heroTitle) {
    const heroTitleEl = document.querySelector(".hero__title");
    if (heroTitleEl) heroTitleEl.textContent = content.heroTitle;
  }
  if (content.heroSubtitle) {
    const heroSubEl = document.querySelector(".hero__subtitle");
    if (heroSubEl) heroSubEl.textContent = content.heroSubtitle;
  }
  if (content.aboutStory) {
    const aboutEl = document.querySelector("#about-story-text");
    if (aboutEl) aboutEl.textContent = content.aboutStory;
  }
    });
  });

  // Scroll shadow
  window.addEventListener("scroll", () => {
    const nav = document.getElementById("main-navbar");
    if (nav) {
      nav.classList.toggle("scrolled", window.scrollY > 10);
    }
  });

  applyTranslations();

  // Apply live Firestore content overrides if present
  if (content.heroTitle) {
    const heroTitleEl = document.querySelector(".hero__title");
    if (heroTitleEl) heroTitleEl.textContent = content.heroTitle;
  }
  if (content.heroSubtitle) {
    const heroSubEl = document.querySelector(".hero__subtitle");
    if (heroSubEl) heroSubEl.textContent = content.heroSubtitle;
  }
  if (content.aboutStory) {
    const aboutEl = document.querySelector("#about-story-text");
    if (aboutEl) aboutEl.textContent = content.aboutStory;
  }

  if (!configured) {
    const noticeEl = document.getElementById("firebase-notice");
    if (noticeEl) {
      noticeEl.textContent = t("firebase_not_configured");
      noticeEl.style.display = "block";
    }
  } else {
    onAuthStateChanged(auth, async (user) => {
      if (!user) return;
      try {
        const profile = await getDocument("users", user.uid);
        if (profile && profile.status === "active") {
          const loginBtn = document.getElementById("nav-login-btn");
          const regBtn = document.getElementById("nav-register-btn");
          const dashUrl = getDashboardUrl(profile.role, basePath);
          if (loginBtn) {
            loginBtn.href = dashUrl;
            loginBtn.setAttribute("data-i18n", "dash_dashboard");
            loginBtn.textContent = t("dash_dashboard");
          }
          if (regBtn) regBtn.style.display = "none";
        }
      } catch {
        // Ignore if profile fetch fails
      }
    });
  }
}

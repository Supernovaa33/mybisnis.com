/**
 * TOUR PENUJAK - Dashboard Language Switcher (ID / EN)
 */

import { getLang, setLang, applyTranslations } from "../translations/dictionary.js";

export function initDashboardLang() {
  const currentLang = getLang();
  document.documentElement.lang = currentLang;

  const topbar = document.querySelector(".dashboard-topbar");
  if (topbar && !topbar.querySelector(".lang-switcher")) {
    const switcher = document.createElement("div");
    switcher.className = "lang-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Language Switcher");
    switcher.innerHTML = `
      <button type="button" class="lang-switcher__btn ${currentLang === "id" ? "active" : ""}" data-lang="id">ID</button>
      <button type="button" class="lang-switcher__btn ${currentLang === "en" ? "active" : ""}" data-lang="en">EN</button>
    `;
    topbar.appendChild(switcher);

    switcher.querySelectorAll(".lang-switcher__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        setLang(lang);
        switcher.querySelectorAll(".lang-switcher__btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyTranslations();
      });
    });
  }

  applyTranslations();
}

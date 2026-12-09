/**
 * TOUR PENUJAK - Unified Admin Sidebar & Topbar Component
 * Ensures 100% consistent navigation across all Admin pages.
 */

import { logoutUser } from "../firebase/auth.js";
import { initDashboardLang } from "./dashboard-i18n.js";

const navItems = [
  { key: "dashboard", href: "dashboard.html", i18n: "dash_dashboard", label: "Dashboard", icon: `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>` },
  { key: "bookings", href: "bookings.html", i18n: "dash_bookings", label: "Bookings", icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>` },
  { key: "users", href: "users.html", i18n: "dash_users", label: "Users", icon: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>` },
  { key: "vehicles", href: "vehicles.html", i18n: "dash_vehicles", label: "Vehicles", icon: `<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>` },
  { key: "destinations", href: "destinations.html", i18n: "", label: "Destinations", icon: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>` },
  { key: "gallery", href: "gallery.html", i18n: "", label: "Gallery", icon: `<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>` },
  { key: "payments", href: "payments.html", i18n: "dash_payments", label: "Payments", icon: `<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>` },
  { key: "website-content", href: "website-content.html", i18n: "dash_web_content", label: "Website Content", icon: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>` },
  { key: "website-settings", href: "website-settings.html", i18n: "dash_web_settings", label: "Website Settings", icon: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>` }
];

export function initAdminLayout(activeKey = "dashboard") {
  const sidebarEl = document.querySelector(".sidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <a href="../index.html" class="sidebar__brand">Admin Panel</a>
      <nav class="sidebar__nav">
        ${navItems.map((item) => `
          <a href="${item.href}" class="sidebar__link ${item.key === activeKey ? "active" : ""}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg>
            <span ${item.i18n ? `data-i18n="${item.i18n}"` : ""}>${item.label}</span>
          </a>
        `).join("")}
        <a href="../index.html" class="sidebar__link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          <span data-i18n="dash_view_site">View Public Site</span>
        </a>
      </nav>
      <button type="button" id="logout-btn" class="btn btn--outline-light btn--sm" style="margin-top: 1rem;" data-i18n="dash_logout">Logout</button>
    `;

    document.getElementById("logout-btn").addEventListener("click", async () => {
      await logoutUser();
      window.location.href = "../auth/login.html";
    });
  }

  initDashboardLang();
}

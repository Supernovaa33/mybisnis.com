/**
 * TOUR PENUJAK - Centralized Site Settings & Content Service
 * Reads live data from Firestore (website_settings/general & website_content/homepage).
 */

import { isFirebaseConfigured } from "../firebase/config.js";
import { getDocument } from "../firebase/firestore.js";

export const defaultSiteSettings = {
  brandName: "TOUR PENUJAK",
  tagline: "Explore More, Travel Better.",
  logoUrl: "",
  address: "Penujak, Praya Barat, Lombok Tengah, NTB, Indonesia",
  whatsapp: "",
  instagram: "",
  email: "",
  mapsQuery: "Penujak,Praya+Barat,Lombok+Tengah"
};

export const defaultSiteContent = {
  heroTitle: "",
  heroSubtitle: "",
  aboutStory: ""
};

export async function getSiteSettings() {
  if (!isFirebaseConfigured()) {
    return { configured: false, data: defaultSiteSettings };
  }
  try {
    const docData = await getDocument("website_settings", "general");
    return {
      configured: true,
      data: { ...defaultSiteSettings, ...(docData || {}) }
    };
  } catch {
    return { configured: true, data: defaultSiteSettings };
  }
}

export async function getSiteContent() {
  if (!isFirebaseConfigured()) {
    return defaultSiteContent;
  }
  try {
    const docData = await getDocument("website_content", "homepage");
    return { ...defaultSiteContent, ...(docData || {}) };
  } catch {
    return defaultSiteContent;
  }
}

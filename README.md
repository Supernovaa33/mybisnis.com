# TOUR PENUJAK — Travel & Vehicle Rental Booking Management System

**Tagline:** *Explore More, Travel Better.*  
**Location:** Penujak, Praya Barat, Lombok Tengah, Nusa Tenggara Barat, Indonesia.

## Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+ Modules)
- **Backend & Database:** Firebase (Authentication, Cloud Firestore, Storage, Security Rules, Cloud Functions)
- **No Frameworks:** Zero React, Vue, Angular, Tailwind, Bootstrap, or PHP.

## Project Structure
```text
tour-penujak/
├── index.html              # Homepage
├── about.html              # About Us, Vision & Mission
├── rental.html             # Vehicle Catalog (Car & Motorcycle, Driver Included)
├── vehicle-detail.html     # Vehicle Detail Page
├── destinations.html       # Lombok Destinations
├── gallery.html            # Photo Gallery
├── contact.html            # Contact Info, Map & Form
├── robots.txt
├── sitemap.xml
├── assets/
│   └── css/
│       ├── variables.css   # Modern Tropical Premium Design Tokens
│       ├── base.css        # Reset & Typography
│       ├── components.css  # Navbar, Footer, Buttons, Cards, WhatsApp Float, Toast
│       └── pages.css       # Hero, Grids, Filters, Gallery
├── js/
│   ├── firebase/
│   │   └── config.js       # Firebase Placeholder Config
│   ├── components/
│   │   └── layout.js       # Reusable Navbar, Footer, WhatsApp Button, Language Switcher
│   ├── services/
│   │   └── site-service.js # Site Settings & Content Service
│   └── translations/
│       └── dictionary.js   # ID / EN Translation Dictionary
└── firebase/
    ├── firestore.rules     # Role-based Firestore Security Rules
    └── storage.rules       # Storage Security Rules
```

## How to Run Locally
1. Open the `tour-penujak/` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.
   *(ES Modules require an HTTP server such as Live Server; opening via `file://` will be blocked by browser CORS).*

## Firebase Configuration
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. **Authentication:** Enable Email/Password sign-in.
3. **Cloud Firestore:** Create database in production mode, then deploy `firebase/firestore.rules`.
4. **Firebase Storage:** Enable Storage, then deploy `firebase/storage.rules`.
5. **Config:** Open `js/firebase/config.js` and replace the placeholder values (`YOUR_FIREBASE_API_KEY`, `YOUR_PROJECT_ID`, etc.) with your project's Web App config.

## Deployment
This is a static-ready frontend. You can deploy `tour-penujak/` directly to:
- **Firebase Hosting** (`firebase deploy`)
- **GitHub Pages**
- **Netlify / Vercel / Cloudflare Pages**

## Implementation Status
- **Phase 1 (Completed):** Project structure, Modern Tropical Premium design system, all 7 public pages, multi-language (ID/EN), responsive navbar & 4-column footer, floating WhatsApp button, SEO files, and Firebase placeholder config & security rules.
- **Phase 2–4 (Next):** Firebase Auth pages (`auth/`), Customer/Driver/Admin dashboards (`customer/`, `driver/`, `admin/`), Booking & Availability engine, Automatic Pricing, Payment verification, and Realtime Chat.

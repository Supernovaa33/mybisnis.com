/**
 * TOUR PENUJAK - Multi-language Dictionary (ID / EN)
 */

export const dictionary = {
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_rental: "Rental",
    nav_destinations: "Destinations",
    nav_gallery: "Gallery",
    nav_contact: "Contact",
    nav_login: "Login",
    nav_register: "Register",
    hero_tagline: "Explore More, Travel Better.",
    hero_title: "Discover Lombok with Comfort and Confidence.",
    hero_subtitle: "Professional travel & vehicle rental with experienced local drivers in Penujak, Central Lombok.",
    hero_cta_rental: "Explore Rental",
    hero_cta_destinations: "Discover Lombok",
    section_featured_badge: "Our Fleet",
    section_featured_title: "Featured Vehicles",
    section_featured_sub: "Well-maintained cars and motorcycles with professional local drivers.",
    section_why_badge: "Why Choose Us",
    section_why_title: "Travel Lombok Without Worry",
    section_dest_badge: "Top Spots",
    section_dest_title: "Popular Destinations",
    section_how_badge: "Simple Process",
    section_how_title: "How It Works",
    section_testi_badge: "Reviews",
    section_testi_title: "What Our Guests Say",
    cta_title: "Ready to Explore Lombok?",
    cta_subtitle: "Book your vehicle with a trusted local driver today.",
    cta_button: "Book Now",
    rental_notice: "All rentals include a professional driver. Self-drive (lepas kunci) is not available.",
    search_placeholder: "Search vehicle name or brand...",
    filter_all_categories: "All Categories",
    filter_car: "Car",
    filter_motorcycle: "Motorcycle",
    filter_all_prices: "All Prices",
    btn_book_now: "Book Now",
    btn_details: "View Details",
    per_day: "/ day",
    seats: "Seats",
    whatsapp_tooltip: "Chat with Us",
    footer_quick_links: "Quick Links",
    footer_services: "Services",
    footer_contact: "Contact Info",
    footer_rights: "All Rights Reserved.",
    firebase_not_configured: "Firebase is not configured yet. Displaying default preview content.",
    dash_dashboard: "Dashboard",
    dash_bookings: "Bookings",
    dash_my_bookings: "My Bookings",
    dash_users: "Users",
    dash_vehicles: "Rental / Vehicles",
    dash_payments: "Payments",
    dash_web_content: "Website Content",
    dash_web_settings: "Website Settings",
    dash_view_site: "View Public Site",
    dash_browse_rental: "Browse Rental",
    dash_chat_driver: "Chat Driver",
    dash_chat_customer: "Chat Customer",
    dash_assignments: "My Assignments",
    dash_profile: "Profile",
    dash_logout: "Logout",
    dash_admin_title: "Admin Dashboard",
    dash_customer_title: "Customer Dashboard",
    dash_driver_title: "Driver Dashboard"
  },
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang Kami",
    nav_rental: "Rental",
    nav_destinations: "Destinasi",
    nav_gallery: "Galeri",
    nav_contact: "Kontak",
    nav_login: "Masuk",
    nav_register: "Daftar",
    hero_tagline: "Explore More, Travel Better.",
    hero_title: "Jelajahi Lombok dengan Nyaman dan Percaya Diri.",
    hero_subtitle: "Layanan travel & rental kendaraan profesional dengan driver lokal berpengalaman di Penujak, Lombok Tengah.",
    hero_cta_rental: "Lihat Rental",
    hero_cta_destinations: "Jelajahi Lombok",
    section_featured_badge: "Armada Kami",
    section_featured_title: "Kendaraan Unggulan",
    section_featured_sub: "Mobil dan motor terawat dengan driver lokal profesional.",
    section_why_badge: "Mengapa Memilih Kami",
    section_why_title: "Perjalanan Lombok Tanpa Khawatir",
    section_dest_badge: "Destinasi Terbaik",
    section_dest_title: "Destinasi Populer",
    section_how_badge: "Proses Mudah",
    section_how_title: "Cara Pemesanan",
    section_testi_badge: "Ulasan",
    section_testi_title: "Kata Pelanggan Kami",
    cta_title: "Siap Menjelajahi Lombok?",
    cta_subtitle: "Pesan kendaraan Anda bersama driver lokal tepercaya hari ini.",
    cta_button: "Pesan Sekarang",
    rental_notice: "Semua rental sudah termasuk driver profesional. Tidak melayani lepas kunci.",
    search_placeholder: "Cari nama atau merek kendaraan...",
    filter_all_categories: "Semua Kategori",
    filter_car: "Mobil",
    filter_motorcycle: "Motor",
    filter_all_prices: "Semua Harga",
    btn_book_now: "Pesan Sekarang",
    btn_details: "Lihat Detail",
    per_day: "/ hari",
    seats: "Kursi",
    whatsapp_tooltip: "Chat dengan Kami",
    footer_quick_links: "Tautan Cepat",
    footer_services: "Layanan",
    footer_contact: "Info Kontak",
    footer_rights: "Hak Cipta Dilindungi.",
    firebase_not_configured: "Firebase belum dikonfigurasi. Menampilkan konten pratinjau default.",
    dash_dashboard: "Dasbor",
    dash_bookings: "Pemesanan",
    dash_my_bookings: "Pemesanan Saya",
    dash_users: "Pengguna",
    dash_vehicles: "Rental / Kendaraan",
    dash_payments: "Pembayaran",
    dash_web_content: "Konten Website",
    dash_web_settings: "Pengaturan Website",
    dash_view_site: "Lihat Website",
    dash_browse_rental: "Lihat Rental",
    dash_chat_driver: "Chat Driver",
    dash_chat_customer: "Chat Pelanggan",
    dash_assignments: "Tugas Saya",
    dash_profile: "Profil",
    dash_logout: "Keluar",
    dash_admin_title: "Dasbor Admin",
    dash_customer_title: "Dasbor Pelanggan",
    dash_driver_title: "Dasbor Driver"
  }
};

export function getLang() {
  return localStorage.getItem("tp_lang") || "en";
}

export function setLang(lang) {
  localStorage.setItem("tp_lang", lang);
  document.documentElement.lang = lang;
}

export function t(key) {
  const lang = getLang();
  return dictionary[lang]?.[key] || dictionary.en[key] || key;
}

export function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
}

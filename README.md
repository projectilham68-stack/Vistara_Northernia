# Vistara Northernia — Interactive Property Catalog (Mandala Bumantara)

Website katalog properti interaktif (Single Page Application) bergaya **American Classic** untuk proyek hunian **Vistara Northernia** oleh **Mandala Bumantara**.

## Struktur Proyek
- `index.html` — Halaman katalog 9 section lengkap (Cover, Architectural Concept Design, Site Plan, Denah, Contoh Kavling Unit 6, Value & Lokasi Strategis, Spesifikasi Bangunan, Galeri Interior, Penutup & Kontak)
- `css/style.css` — Tema warna Deep Charcoal (`#1A1D24`), Warm Cream (`#F5F3EE`), Champagne Gold (`#C5A880`), animasi scroll, frame lengkung klasik, dan styling Lightbox
- `js/app.js` — Interaktivitas: scroll-spy, Side Dot Navigation, Tab Switcher Denah (1st Floor / 2nd Floor / Berdampingan), Filter Galeri Interior, dan Lightbox Zoom/Navigasi
- `public/images/` — Seluruh aset gambar dari Google Drive yang sudah dipetakan & dioptimasi ke WebP/PNG (`logo/`, `exterior/`, `plans/`, `interior/`)
- `scripts/map_drive_assets.py` — Script Python untuk memetakan ulang & mengoptimasi aset dari folder Google Drive

## Deploy ke GitHub Pages
1. Buat repositori baru di GitHub (misalnya `vistara-northernia-catalog`).
2. Unggah seluruh isi folder ini (termasuk `index.html`, `css/`, `js/`, dan `public/`).
3. Buka **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
4. Website katalog langsung aktif dan 100% responsif di desktop maupun mobile.

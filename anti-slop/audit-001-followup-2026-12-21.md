# Anti-Slop Audit #001 Follow-Up Report (2026-12-21)

- **Audit Source:** `anti-slop/audit-001-2026-12-21.md`
- **Approved Scope:** All 18 findings (`#1` to `#18`), confirmed Light & Dark Neumorphism direction (`DESIGN.md`), and removal of placeholder `"SOON"` projects (ID 4 & 5).
- **Execution Note (R-35):** Terminal execution is strictly disabled by user global rules, so `npm run build`, `npm run lint`, and live browser clicks were not executed. Every source file, token pairing, type contract, and interactive control was verified by direct code inspection instead.

---

## Ringkasan Perbaikan per Temuan

| # | Rule | Status | Perubahan Utama |
|---|---|---|---|
| 1 | R-02 | Fixed | Em dash dihapus dari teks copyright di `src/components/Footer.tsx`. |
| 2 | R-25 | Fixed | Semua warna diganti ke token semantik Light & Dark Neumorphism dengan rasio terhitung >= 5.10:1 (termasuk teks accent pada permukaan cekung). |
| 3 | R-03 | Fixed | Layout mobile-first 3-state (1-col -> 2-col -> 3-col/split), tombol >= 44px (`min-h-11`/`min-h-12`), `min-h-dvh`, menu mobile berlabel `"Menu"`, dan ukuran teks minimum 12px. |
| 4 | R-26, R-38 | Fixed | Proyek `"SOON"` (ID 4 & 5) dihapus dari `src/models/project.ts`, markdown mentah `**` di proyek ID 10 dibersihkan, dan lookup logo teknologi dibuat case-insensitive (`getTechLogoUrl`). |
| 5 | R-24 | Fixed | Ditambahkan `<header>`/`<nav>` di `src/components/Navbar.tsx` dengan tautan nyata `#about`, `#projects`, `#certifications`, `#contact` + tombol tema Light/Dark. |
| 6 | R-32 | Fixed | Kartu proyek diubah ke `<button type="button">`, tab memakai ARIA `tablist`/`tab`/`tabpanel` + navigasi panah keyboard, modal memakai `role="dialog"`, focus trap `Tab`/`Shift+Tab`, `Escape`, dan pengembalian fokus ke tombol pemicu; `:focus-visible` 3px dan skip link aktif. |
| 7 | R-34 | Fixed | Tema ganda Light Neumorphism (`#E6EBF2`) dan Dark Neumorphism (`#1B2230`) aktif dengan `useThemeController`, `localStorage`, `prefers-color-scheme`, dan inline init script pencegah flash tema di `index.html`. |
| 8 | R-39 | Fixed | Landmark `<header>`, `<nav>`, `<main>`, `<footer>` lengkap; hierarki heading rapi (`h1` -> `h2` -> `h3`); base CSS `cursor: pointer`; `rel="noopener noreferrer"` di semua tautan eksternal; `alt` deskriptif; guard `prefers-reduced-motion`; favicon diperbaiki ke `/nandaarjuna.me/favicon.svg`. |
| 9 | R-27 | Fixed | Empty state informatif di `ProjectGallery` dan `CertificationSection` serta fallback error untuk foto profil, thumbnail/detail proyek, logo sertifikat, dan ikon teknologi. |
| 10 | R-40 | Fixed | Foto hero memiliki `width={360}`, `height={450}`, `fetchPriority="high"` tanpa lazy; gambar di bawah fold memiliki dimensi eksplisit, `loading="lazy"`, dan `decoding="async"`. |
| 11 | R-37 | Fixed | `DESIGN.md` dibuat sebagai sumber kebenaran token. Catatan: `src/App.css` tidak diimpor lagi dan aman dihapus secara manual (tidak ada tool hapus file non-terminal). |
| 12 | R-06 | Fixed | Pasangan font `Outfit` (display) + `Work Sans` (body) dimuat dengan `display=swap`; tracking ekstrem `0.4em`-`0.5em` dihapus. |
| 13 | R-01, R-12, R-10 | Fixed | Garis vertikal dekoratif di Hero & sertifikat dihapus; elevasi disatukan lewat utility Neumorphism (`neu-raised`, `neu-raised-elevated`, `neu-inset`, `neu-interactive`). |
| 14 | R-14 | Fixed | Proyek pertama di setiap kategori tampil sebagai kartu unggulan horizontal 12-kolom (`lg:grid-cols-12`), diikuti grid 2-kolom untuk proyek lainnya. |
| 15 | R-19 | Fixed | Transisi diseragamkan ke `150ms` (tactile press) dan `220ms` (hover/state) dengan dukungan `prefers-reduced-motion`. |
| 16 | R-05, R-11 | Fixed | Carousel scroll tersembunyi diganti grid responsif + toggle `"Show all 16 certifications"`, dan border-radius dibakukan ke skala `10px / 14px / 20px / 26px`. |
| 17 | R-15, R-21, R-29 | Fixed | CTA dibuat spesifik (`View Selected Work`, `Send an Email`, `Inspect project details`, `View Source on GitHub`, `Email muhammadnandaaf@gmail.com`) dengan 1 palet netral + 1 accent terkontrol. |
| 18 | R-31 & `/ponytail` | Fixed | Dipisah bersih menjadi `src/models/` (`profile.ts`, `project.ts`, `certificate.ts`), `src/controllers/` (`useThemeController.ts`, `usePortfolioController.ts`), View di `src/components/`, dan re-export kompatibel di `src/types/`. |

---

## Delivery Gate Report (Code Inspection Verification)

### Block 1: Hard Gate
- **R-02 PASS:** Tidak ada karakter em dash (`U+2014`) di seluruh teks UI maupun data model (`src/models/`, `src/components/`, `src/App.tsx`).
- **R-03 PASS:** Semua container memakai padding responsif (`px-5 sm:px-8 lg:px-10`), grid 3-state (`1-col -> md:2-col -> lg:3-col/12-col`), `min-w-0`, `wrap-anywhere`, dan kontrol `min-h-11`/`min-h-12` (>= 44px).
- **R-17 PASS:** Hanya menampilkan angka nyata yang dihitung langsung dari array data (`categoryCounts` dan `certificatesData.length`).
- **R-18 PASS:** Tidak ada bagian testimoni fiktif.
- **R-23 PASS:** Memakai foto profil, screenshot proyek, dan PDF sertifikat asli pemilik; tidak ada aset fiktif baru yang dibuat tanpa izin.
- **R-24 PASS:** Setiap tautan navbar (`#about`, `#projects`, `#certifications`, `#contact`) mengarah ke ID section nyata di DOM.
- **R-25 PASS:** Semua pasangan warna terhitung via formula WCAG 2.x >= 5.10:1 di Light Mode dan >= 5.67:1 di Dark Mode (detail tabel di `DESIGN.md`).
- **R-26 PASS:** Setiap kontrol memiliki aksi nyata (scroll anchor, toggle tema, buka/tutup menu mobile, pindah tab kategori, buka/tutup modal proyek, toggle daftar sertifikat, tautan eksternal GitHub/PDF/sosial, `mailto:`); tidak ada kontrol mati.
- **R-27 PASS:** Empty state hadir di `ProjectGallery` dan `CertificationSection`; image error fallback hadir di `Hero`, `ProjectGallery`, `ProjectModal`, dan `CertificationSection`.
- **R-28 PASS:** Tidak ada section FAQ generik.
- **R-32 PASS:** Semua kontrol berbasis `<button>`/`<a>`, fokus terlihat 3px (`:focus-visible`), skip link tersedia, tab mendukung ArrowLeft/ArrowRight/Home/End, modal menerapkan focus trap + `Escape` + fokus kembali ke kartu pemicu.
- **R-33 PASS:** Seluruh fitur ditulis langsung di kode sumber tanpa skrip patch.
- **R-34 PASS:** Mode Light Neumorphism (`[data-theme="light"]`) dan Dark Neumorphism (`[data-theme="dark"]`) didefinisikan penuh lewat CSS custom properties yang dipakai konsisten di semua komponen.
- **R-35 PASS (Code Inspection Only):** Build dan klik browser langsung tidak dapat dijalankan karena aturan global melarang eksekusi terminal. Verifikasi per elemen melalui inspeksi kode:
  - Skip link (`App.tsx`) -> melompat ke `<main id="main-content" tabIndex={-1}>`.
  - Brand link & Desktop/Mobile Nav (`Navbar.tsx`) -> melompat ke `#about`, `#projects`, `#certifications`, `#contact` dan menutup drawer mobile.
  - Theme toggle (`Navbar.tsx` -> `useThemeController`) -> menukar `'light'` <-> `'dark'`, memperbarui `document.documentElement.dataset.theme`, `colorScheme`, dan `localStorage`.
  - Mobile Menu button (`Navbar.tsx`) -> membuka/menutup `#mobile-nav-drawer` (`aria-expanded`, tutup via `Escape` atau klik tautan).
  - Hero CTAs (`Hero.tsx`) -> `"View Selected Work"` ke `#projects`, `"Send an Email"` ke `mailto:muhammadnandaaf@gmail.com`.
  - Category tabs (`ProjectGallery.tsx`) -> memfilter proyek `'web'` (3) vs `'data'` (5), mendukung klik dan panah keyboard.
  - Project cards (`ProjectGallery.tsx`) -> memanggil `openProject(project, triggerEl)` dan membuka `ProjectModal`.
  - Project modal (`ProjectModal.tsx`) -> menutup via tombol Close, `Escape`, atau klik backdrop, memulihkan fokus kartu pemicu; `"View Source on GitHub"` membuka repo asli dengan `rel="noopener noreferrer"`.
  - Certification toggle & cards (`CertificationSection.tsx`) -> menukar tampilan 6 vs 16 sertifikat; setiap kartu membuka PDF asli di tab baru dengan `rel="noopener noreferrer"`.
  - Footer email, social links, & Back to top (`Footer.tsx`) -> membuka `mailto:`, 4 profil sosial asli, dan scroll ke `#about`.
- **R-36 PASS:** Tidak ada klaim keamanan, metrik, atau skor performa yang dibuat-buat.
- **R-37 PASS:** `DESIGN.md` dibuat dan disetujui pemilik sebelum perubahan kode sumber.
- **R-38 PASS:** Semua proyek, sertifikat, dan profil adalah data asli; 2 placeholder `"SOON"` dihapus sesuai konfirmasi.
- **R-39 PASS:** Base `cursor: pointer`, elemen native `<button>`/`<a href>`, `aria-label` untuk kontrol ikon, `aria-hidden="true"` pada SVG dekoratif, `alt` deskriptif, `prefers-reduced-motion`, `<html lang="en">`, `<title>`, landmarks, satu `<h1>`, tanpa level heading loncat, viewport zoom aktif.
- **R-40 PASS:** Semua `<img>` dan `<svg>` memiliki dimensi eksplisit, hero image memakai `fetchPriority="high"` tanpa lazy, tidak ada third-party script render-blocking, dan tidak ada angka Lighthouse/CWV yang diklaim tanpa pengukuran.

### Block 2: Purpose-Gate
- **R-01 PASS:** Tidak ada gradien default AI; satu accent Ember Orange dipakai khusus untuk fokus, tab aktif, dan CTA utama (`DESIGN.md`).
- **R-04 PASS:** Ikon SVG seragam (stroke `1.75px`) hanya untuk aksi/identitas nyata (tema, menu, close, external link, mail, 4 kanal sosial) tanpa ikon generik AI atau emoji.
- **R-06 PASS:** `Outfit` + `Work Sans` dipilih secara sadar agar geometri huruf menyatu dengan kontur Neumorphism (`DESIGN.md`).
- **R-07 PASS:** Latar belakang datar bersih tanpa pola grid/blueprint.
- **R-08 PASS:** Ikon panah eksternal hanya hadir pada tautan yang benar-benar membuka tab baru (`PDF`, `GitHub`, profil sosial).
- **R-09 PASS:** Tidak ada capsule badge dekoratif di atas H1 maupun label buzzword; hanya label status fungsi nyata (`PDF`, jumlah proyek).
- **R-10 PASS:** Glassmorphism tidak dipakai; modal memakai permukaan padat `neu-raised-elevated` di atas scrim gelap.
- **R-12 PASS:** Elevasi bayangan ganda Neumorphism dibatasi pada kartu interaktif, tombol, navbar, dan modal; latar belakang dan paragraf tetap datar (`DESIGN.md`).
- **R-13 PASS:** Tidak ada efek glow.
- **R-14 PASS:** Kartu proyek bervariasi hierarki (kartu unggulan full-width 12-kolom vs grid 2-kolom).
- **R-19 PASS:** Transisi taktil 150ms/220ms sesuai dial `MOTION 2`, tanpa loop tak berujung dan mematuhi `prefers-reduced-motion`.
- **R-22 PASS:** Tidak ada ilustrasi generik; hanya foto asli dan screenshot proyek asli.

### Block 3: Liveliness
- **Dials declared:** `ENERGY 2 / RHYTHM 2 / MOTION 2` -> PASS.
- **Output matches dials:** Komposisi bervariasi antar section (asimetris Hero, featured + grid Projects, compact 3-col Certifications, 2-col Contact surface) -> PASS.
- **Clear focal point per screen:** Nama + potret berbingkai di Hero, proyek unggulan di Projects, kartu kontak di Footer -> PASS.
- **Structural whitespace:** Padding dan jarak ritmis antar section (`py-14 sm:py-20`) -> PASS.
- **One deliberate accent:** Ember Orange (`#A83600` Light / `#FF7A29` Dark) -> PASS.
- **Identity motif:** Permukaan clay Neumorphism terangkat/cekung konsisten di Light & Dark -> PASS.
- **Design Read declared:** Tercatat di `DESIGN.md` dan `audit-001-2026-12-21.md` -> PASS.

### Block 4: Craftsmanship & Quality Locks
- **C-1..C-5 PASS:** Setiap keputusan terdokumentasi di `DESIGN.md`, seluruh kontrol fungsional, konten 100% asli, kedua tema dan state fallback terkelola.
- **R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS:** Struktur konten asli tanpa template AI, skala radius 4-tingkat, CTA spesifik, tanpa buzzword (`Intelligent` di data Agrolens juga diganti), Light & Dark toggle aktif, palet 1 netral + 1 accent, tanpa meniru produk lain, seluruh alasan tertulis di `DESIGN.md`.


# Dika Razan Al Ihkam — Portfolio Web Application

A modern, highly interactive **Glassmorphism ("Luminous Editorial")** portfolio web application built with **React 18 + Vite + Tailwind CSS**, integrating the design system exported from Stitch and Dika Razan's personal CV credentials & photography.

---

## 🚀 Quick Start

Pastikan berada di folder project ini:

```bash
# 1. Jalankan live development server
npm run dev

# 2. Build untuk hosting publik (Vercel, Netlify, GitHub Pages)
npm run build

# 3. Preview hasil build produksi secara lokal
npm run preview
```

Server lokal akan otomatis berjalan di `http://localhost:3000`.

---

## 🐙 Panduan Menghubungkan ke GitHub (2 Menit)

Repository Git lokal sudah disiapkan dan di-commit di branch `main`. Ketika Anda siap menghubungkannya ke GitHub:

1. **Buat Akun GitHub**:
   - Buka [github.com/signup](https://github.com/signup).
   - Daftar dengan email Anda (`dikarazan2@gmail.com`) dan pilih username yang diinginkan (misalnya `dikarazan` atau `dikarazanalihkam`).
2. **Buat Repository Baru di GitHub**:
   - Klik tombol **New Repository** di GitHub.
   - Beri nama repository: `portfolio` (atau `portfolio-dikarazan`).
   - Pilih **Public**, dan **JANGAN** centang "Add a README file" (karena sudah ada di sini).
3. **Hubungkan & Push Code**:
   Buka terminal di folder ini dan jalankan:
   ```bash
   git remote add origin https://github.com/<username-anda>/portfolio.git
   git push -u origin main
   ```
4. **Deploy Gratis ke Vercel atau Netlify**:
   - Buka [vercel.com](https://vercel.com) -> Login with GitHub -> Import repository `portfolio` -> Klik **Deploy**!
   - Website Anda langsung aktif online dengan domain kustom atau gratis (misal: `dikarazan.vercel.app`).

---

## 📂 Daftar 6 Proyek yang Telah Diinput

1. **Financial Ledger & AR Management Portal**: Modul rekonsiliasi Account Receivable (AR) berbasis SAP & Web untuk verifikasi transaksi piutang tanpa deviasi.
2. **Warehouse Stock Opname & Inventory Controller**: Sistem pencatatan logistik barang keluar-masuk & stock opname harian untuk Arra Niaga.
3. **Academic UI/UX Practicum Design System**: Library komponen Figma & design tokens untuk 200+ mahasiswa praktikum UI/UX Telkom University.
4. **Interactive Web Programming Lab Platform**: Modul praktikum web interaktif untuk kurikulum pemrograman web Telkom University.
5. **Luminous Editorial — Glassmorphism Portfolio**: Repositori kode portofolio website ini sendiri (React + Vite + Tailwind CSS).
6. **SAP & Excel Accounting Automation Suite**: Rangkaian skrip dan formula automasi audit transaksi jurnal umum, AR/AP, dan rekonsiliasi bank.

---

## 📁 Struktur Direktori Proyek

```text
Portofolio/
├── 07-mobile-portfolio-landing-page/ # Mobile screen visual & code
│   ├── index.html
│   └── screenshot.png
├── screens/                  # High-resolution screenshots (Desktop + Mobile)
├── code/                     # Original self-contained HTML screens dari Stitch
├── 01-design-system/         # Design System specification & JSON tokens
├── src/
│   ├── assets/               # Foto profil resmi & visual assets
│   ├── components/
│   │   ├── Navbar.jsx        # Glassmorphic header with responsive mobile drawer & GitHub link
│   │   ├── Hero.jsx          # Editorial hero, compact mobile metrics & 3D profile card
│   │   ├── About.jsx         # Mobile stacked convergence card & Desktop interactive Venn diagram
│   │   ├── Projects.jsx      # Filterable work showcase with GitHub links & modals
│   │   ├── Skills.jsx        # Cross-disciplinary toolkit & verified certifications
│   │   ├── Contact.jsx       # WhatsApp direct, Email, & GitHub repository card
│   │   ├── Footer.jsx        # Minimalist editorial footer
│   │   └── CvModal.jsx       # Printable interactive curriculum vitae modal
│   ├── data/
│   │   └── portfolioData.js  # Centralized CV, GitHub links & credentials data store
│   ├── App.jsx               # Main application layout with ambient blur physics
│   ├── main.jsx              # React root entry point
│   └── index.css             # Tailwind base & custom optical glass utilities
├── dist/                     # Optimized production bundle (ready to deploy)
├── package.json
└── README.md
```

# Dika Razan Al Ihkam — Portfolio Web Application

A modern, highly interactive **Glassmorphism ("Luminous Editorial")** portfolio web application built with **React 18 + Vite + Tailwind CSS**, integrating the design system exported from Stitch and Dika Razan's personal CV credentials & photography.

---

## 🚀 Cara Menjalankan Website (Quick Start)

Pastikan berada di folder project ini:

```bash
# 1. Jalankan live development server
npm run dev

# 2. Atau build untuk hosting publik (Vercel, Netlify, GitHub Pages)
npm run build

# 3. Preview hasil build produksi secara lokal
npm run preview
```

Server lokal akan otomatis berjalan di `http://localhost:3000`.

---

## 📁 Struktur Direktori Proyek

```text
Portofolio/
├── src/
│   ├── assets/               # Foto profil resmi & visual assets
│   ├── components/
│   │   ├── Navbar.jsx        # Glassmorphic header with responsive mobile drawer
│   │   ├── Hero.jsx          # Editorial hero & floating 3D glass card
│   │   ├── About.jsx         # Interactive Tri-Axis Venn Diagram & career timeline
│   │   ├── Projects.jsx      # Filterable selected work showcase & modal dialogs
│   │   ├── Skills.jsx        # Cross-disciplinary toolkit & verified certifications
│   │   ├── Contact.jsx       # WhatsApp direct trigger & quick message form
│   │   ├── Footer.jsx        # Minimalist editorial footer
│   │   └── CvModal.jsx       # Printable interactive curriculum vitae modal
│   ├── data/
│   │   └── portfolioData.js  # Centralized CV & credentials data store
│   ├── App.jsx               # Main application layout with ambient blur physics
│   ├── main.jsx              # React root entry point
│   └── index.css             # Tailwind base & custom optical glass utilities
├── dist/                     # Optimized production bundle (ready to deploy)
├── screens/                  # High-resolution screenshots dari Stitch MCP
├── code/                     # Original self-contained HTML screens dari Stitch
├── 01-design-system/         # Design System specification & JSON tokens
├── index.html                # HTML template with Google Fonts & Material Symbols
├── tailwind.config.js        # Stitch design token colors, typography & spacing
├── vite.config.js            # Vite build configuration
└── package.json
```

---

## 🎨 Desain & Fitur Interaktif
1. **Luminous Editorial Aesthetics**: Gradasi midnight gelap (`#0a0f1e`), pendaran orb ambient (*Electric Indigo*, *Cyan Teal*, *Soft Violet*), dan kisi dot matrix arsitektural.
2. **Interactive Tri-Axis Venn Diagram**: Klik setiap lingkaran (IT & Systems, Finance & Data, Design & UX) untuk melihat penjabaran keahlian secara real-time.
3. **Filter Proyek**: Navigasi proyek berbasis kategori dengan modal dialog technical breakdown.
4. **Meter Keahlian & Kredensial**: Penilaian kompetensi 5-skala dan sertifikasi resmi SAP & Google UX.
5. **Direct Channels**: Terintegrasi langsung dengan WhatsApp (`08123166173`) dan Email (`dikarazan2@gmail.com`).

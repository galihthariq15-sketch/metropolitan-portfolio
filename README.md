# METROPOLIS — Personal Portfolio

Website portofolio personal bertema **Metropolitan City — Urban Digital Experience** untuk **Galih Thaariq Hidayat** (Teknologi Rekayasa Internet, Universitas Gadjah Mada).

*Building Systems. Creating Experiences.*

## Teknologi

- **React 19 + Vite**
- **Tailwind CSS v4**
- **Framer Motion (`framer-motion`)**
- **Lucide React (`lucide-react`)**
- **Google Fonts**: Space Grotesk, Inter, IBM Plex Mono

## Struktur Folder

```plaintext
metropolitan-portfolio/
├── public/
│   ├── images/
│   │   ├── skyline.webp
│   │   ├── architecture.webp
│   │   ├── contact-skyline.webp
│   │   ├── profile.webp
│   │   └── projects/
│   │       ├── hospital-network.webp
│   │       ├── mikrotik-ospf.webp
│   │       ├── smart-food-warmer.webp
│   │       ├── senopati-ugm-2027.webp
│   │       └── netcomp-5.webp
│   └── cv.pdf
├── src/
│   ├── components/
│   │   ├── LoadingScreen.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── SkillMap.jsx
│   │   ├── Timeline.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── experience.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi (siap deploy ke Vercel / Netlify / GitHub Pages):

```bash
npm run build
```

## Cara Mengganti Konten Pribadi

1. **Biodata, Email, Media Sosial, Statistik** → edit `src/data/profile.js`
2. **Daftar Proyek & Detail Studi Kasus** → edit `src/data/projects.js`
3. **Jalur Skill Map MRT** → edit `src/data/skills.js`
4. **Pengalaman & Organisasi** → edit `src/data/experience.js`
5. **Foto Profil & Proyek** → ganti file gambar di `public/images/` (pertahankan nama file `.webp` agar tidak perlu mengubah path)
6. **File CV** → ganti `public/cv.pdf` dengan CV PDF final Anda

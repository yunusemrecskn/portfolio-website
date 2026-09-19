<div align="center">

# 🌐 3D Portfolio Website

**Multi-page personal portfolio with an interactive Three.js 3D desk scene — Vite, vanilla JS, deployed on Vercel.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![2026](https://img.shields.io/badge/2026-2ea44f?style=for-the-badge)

### [🔗 Live demo](https://yunus-emre-coskun.vercel.app)

</div>

---

## 📖 Overview

My personal portfolio site. The home page opens on a hand-built 3D desk scene (monitor, desk objects, lighting) rendered with Three.js; the rest of the site is a fast multi-page layout built with Vite. All content lives in a single data file, so updating projects or experience never touches the layout code.

## ✨ Features

- Interactive 3D desk / monitor scene built from scratch with Three.js
- Eight pages: home, about, experience, projects, project detail (`proje.html?id=`), skills, achievements, contact
- Single source of truth for content in `src/data.js`
- Responsive layout for phone, tablet and desktop
- Static build deployed on Vercel

## 🚀 Getting Started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

## 📁 Project Structure

```text
portfolio-website/
├── public/
├── src/
│   ├── data.js
│   ├── desk.js
│   ├── layout.js
│   ├── main.js
│   ├── scene.js
│   └── style.css
├── basarilar.html
├── deneyim.html
├── hakkimda.html
├── iletisim.html
├── index.html
├── package-lock.json
├── package.json
├── proje.html
├── projeler.html
├── vercel.json
├── vite.config.js
└── yetenekler.html
```

## 🎓 Context

Personal project, September 2026.

---

<div align="center">

Made by **[Yunus Emre Coşkun](https://github.com/yunusemrecskn)** · Computer Engineering @ Fatih Sultan Mehmet Vakıf University

</div>

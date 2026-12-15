
# TheSCAYWay
# TheSCAYWay — *Find Your Way. Follow the Wild.*

A personal outdoor adventure magazine, trail journal, campfire kitchen guide, nature photography portfolio, and creative art collection built with **React**, **Vite**, and **Tailwind CSS**.

---

## Project Structure

```text
thescayway-website/
├── .github/
│   └── workflows/
│       └── deploy.yml        # Automated GitHub Pages deployment workflow
├── public/                   # Static assets (put your custom photos/artworks in public/images/)
├── src/
│   ├── data/
│   │   └── siteData.js       # Central content file for Adventures, Recipes, Photos & Art
│   ├── App.jsx               # Complete 5-page application, modals, and lightboxes
│   ├── index.css             # Tailwind directives, typography & paper-grain texture
│   └── main.jsx              # React entry point
├── index.html                # SEO metadata & Google Fonts (Cormorant Garamond + Plus Jakarta Sans)
├── package.json              # Dependencies & npm scripts
├── tailwind.config.js        # Custom earthy color palette (#243D2C, #647653, #A3B18A, #806044, #E8DFCA, #F7F5ED)
├── postcss.config.js
└── vite.config.js

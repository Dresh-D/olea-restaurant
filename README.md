# Olea — Mediterranean kitchen, Lisbon

An editorial restaurant site for a Mediterranean bistro. Built with React + Vite. Warm cream theme with olive + terracotta accents, Cormorant Garamond serif display typography.

## Run locally

```bash
npm install
npm run dev
```

Opens at **http://localhost:5175**.

## Sections

1. **Navbar** — minimal sticky header, "Reserve" CTA, fullscreen mobile menu
2. **Hero** — bold serif headline, restaurant essentials bar
3. **Story** — two-column with abstract still-life visual + quote
4. **Menu** — 3 categories (Antipasti, Primi, Dolci) with dishes, descriptions, prices
5. **Reservation** — working form: date / party / time / contact / notes — full dark section
6. **Visit** — hours table + abstract SVG map + address/phone/metro info
7. **Press & awards** — review quotes from publications + award pills
8. **Footer** — brand + contact + social

## Customizing

- **Restaurant name & copy** — edit text directly inside each `.jsx` file
- **Colors** — edit CSS variables at the top of `src/styles/global.css`
- **Menu items** — edit the `menu` array in `src/components/Menu.jsx`
- **Hours** — edit the `hours` array in `src/components/Visit.jsx`
- **Press quotes & awards** — `src/components/Press.jsx`
- **Address & phone** — search the codebase for "Rua das Flores" or "+351"

## Deploy to Vercel

```bash
# Push to GitHub
gh repo create olea-restaurant --public --source=. --remote=origin --push
```

Then vercel.com → Import Project → pick the repo → Deploy. Done.

## File map

```
olea-restaurant/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/global.css
    └── components/
        ├── Navbar.{jsx,css}
        ├── Hero.{jsx,css}
        ├── Story.{jsx,css}
        ├── Menu.{jsx,css}
        ├── Reservation.{jsx,css}
        ├── Visit.{jsx,css}
        ├── Press.{jsx,css}
        └── Footer.{jsx,css}
```

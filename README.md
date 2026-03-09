# Keycore Clinical Innovations — Website

React + Vite + Tailwind CSS website for **Keycore Clinical Innovations Private Limited**.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/services` | Services |
| `/innovation` | Innovation & Projects |
| `/insights` | Insights / Blog |
| `/collaborations` | Collaboration Opportunities |
| `/contact` | Contact |
| `/careers` | Careers (Robotic Engineer opening) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## Tech Stack

- **React 18** + **React Router 6**
- **Vite 5** (bundler)
- **Tailwind CSS 3** (styling)
- **Google Fonts** — Outfit + DM Sans

## Forms

The Contact and Careers pages submit to [Formspree](https://formspree.io/).
Replace `YOUR_FORM_ID` in `src/pages/Contact.jsx` and `src/pages/Careers.jsx` with your actual Formspree endpoint IDs.

## Brand Colours

| Token | Hex |
|---|---|
| `navy` | `#0D2545` |
| `teal` | `#1A7A6E` |
| `cyan` | `#2DC5B5` |
| `steel` | `#4A90D9` |

## Deployment (GitHub Pages)

This project is configured to deploy automatically to GitHub Pages via GitHub Actions on every push to `main`.

**One-time setup:**
1. Go to your repo → **Settings → Pages**
2. Under *Source*, select **GitHub Actions**
3. Push to `main` — the site will be live at `https://tej-kodur.github.io/keycard/`

**React Router note:** All routes are client-side. GitHub Pages returns a 404 for deep links. Add a `public/404.html` that redirects to `index.html` if you need direct URL access to routes other than `/`.

## To Do Before Launch

- [ ] Replace placeholder social links (`href="#"`) with real URLs
- [ ] Add company logo SVG to `public/` and update `Navbar.jsx`
- [ ] Set up Formspree form IDs for Contact and Careers pages
- [ ] Add `og:image` meta tag to `index.html`
- [ ] Configure hosting (Vercel / Netlify recommended)

# Foody

A responsive food ordering and delivery landing page built with **Next.js (App Router)** and **React**. It showcases featured salads, promotional offers, food categories, popular dishes, chef profiles, and a mobile app promo with lightweight client-side interactions.

## Features

- **Responsive Header** — Navigation links with active state, collapsible mobile menu, toggleable search bar, live cart count badge, and sign-in trigger.
- **Hero Section** — Headline banner, primary call to action, kitchen video button, `20% Off` badge, and delivery/pickup info card.
- **Featured Salad Carousel** — Cycles through menu items with previous/next controls, favorite (heart) toggles, ratings, and add-to-cart buttons.
- **Promo Collage & Categories** — Featured burger, waffle, and crispy bites cards with quick order actions alongside category highlights.
- **Delivery & Services Showcase** — Pizza delivery overview with food order and restaurant promotion cards.
- **Top Foods & Team Sections** — Highlights popular food categories and chef profiles.
- **App Promo Section** — Discount banner with Google Play / App Store buttons and a CSS phone UI mockup.
- **Toast Notifications** — Temporary status banner confirming cart updates, favorites, search queries, and placeholder actions.
- **Footer** — Brand summary, social links, sitemap columns, and copyright info.

## Tech Stack

- [Next.js](https://nextjs.org/) `16.2.10` (App Router)
- [React](https://react.dev/) `19.2.4`
- [Tailwind CSS](https://tailwindcss.com/) `4` (via `@tailwindcss/postcss`)
- [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react` `^2.1.10`)
- Google Fonts via `next/font/google`: **Playfair Display** and **Plus Jakarta Sans**
- Custom CSS design tokens in `app/globals.css`

## Project Structure

```text
foody/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── app-promo-section.js
│   ├── categories-section.js
│   ├── delivery-section.js
│   ├── foody-page.js
│   ├── hero-section.js
│   ├── salad-carousel.js
│   ├── site-footer.js
│   ├── site-header.js
│   ├── team-section.js
│   └── top-foods-section.js
├── data/
│   └── foody-data.js
├── public/
│   └── images/
│       ├── chef-1.jpg
│       ├── chef-2.jpg
│       ├── chef-3.jpg
│       ├── crispy-bites.jpg
│       ├── hero-salad.jpg
│       ├── salad-berries.jpg
│       ├── salad-healthy.jpg
│       ├── tasty-burger.jpg
│       ├── top-pasta.jpg
│       ├── top-pizza.jpg
│       ├── waffle-dessert.jpg
│       └── woman-pizza.jpg
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

## Getting Started

### Prerequisites

- **Node.js** (v18.18+ or v20+ recommended for Next.js 16)
- **npm** (included with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd foody
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the production server after building. |
| `npm run lint` | Runs `eslint` (note: `eslint` is not currently listed in `devDependencies`, so install it first if you want to run linting). |

## Customization

- **Menu, Categories, Team & Links** — Edit [`data/foody-data.js`](data/foody-data.js) to update navigation items, salads, categories, top foods, team members, and footer columns.
- **Images** — Replace or add assets inside [`public/images/`](public/images/). `next.config.mjs` sets `images: { unoptimized: true }`.
- **Colors & Design Tokens** — Adjust the CSS variables defined under `:root` in [`app/globals.css`](app/globals.css).
- **Interactive Logic** — All state (`activeNav`, `cartCount`, `favorites`, `searchQuery`, toast `notice`, etc.) currently lives in [`components/foody-page.js`](components/foody-page.js) as client-side mock state ready to be wired to a real backend, search filter, authentication dialog, or checkout flow.

## Note Before Pushing to GitHub

The existing `.gitignore` already excludes `node_modules/`, `.next/`, `out/`, `.env*`, and build logs so only source files and assets will be uploaded.

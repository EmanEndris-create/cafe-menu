# The Daily Grind

A responsive café menu page built with React and Vite. It showcases four featured coffee drinks with photos, descriptions, and prices.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available Scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run ESLint.

## Project Structure

- `src/App.jsx` — renders the page header and menu.
- `src/components/Header.jsx` — café title and subtitle.
- `src/components/MainMenu.jsx` — featured drinks and their details.
- `src/components/MenuItem.jsx` — reusable menu item card.
- `src/coffee images/` — drink photos.
- `src/style.css` — page layout, styling, and responsive grid.

This project is a static menu display; ordering and payment are not implemented.
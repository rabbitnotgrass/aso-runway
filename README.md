# ASO RUNWAY

A digital fashion runway and shoppable lookbook demo inspired by contemporary African fashion editorials.

## What is included

- **Digital runway** — select a look from a horizontal, depth-layered model lineup with animated transitions.
- **Lookbook** — responsive collection grid with category filters and eight sample looks.
- **Shop the look** — slide-out product panel with product details, individual add-to-bag actions, and a complete-look action.
- **Shopping bag** — quantity controls, subtotal calculation, and a demo checkout action.
- **Responsive layout** — desktop, tablet, and mobile navigation/layouts.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

Requirements: Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.tsx       Main runway, lookbook, product drawer, and cart interactions
  data.ts       Demo collection and product catalogue
  index.css     Design system, layout, animation states, and responsive styles
  main.tsx      React entry point
```

## Demo notes

- Product prices and catalogue data are illustrative.
- Product and editorial imagery are loaded from Unsplash URLs; an internet connection is required for those images.
- Checkout is intentionally a placeholder. Connect a payment provider and backend before accepting real orders.
- The WOMEN, MEN, ALL, and EVERYONE tabs currently show the complete demo collection. Other category tabs filter by each look's category.

## Next steps

1. Replace demo photography with licensed transparent-background model cutouts for a stronger runway depth effect.
2. Connect product, designer, inventory, and order APIs.
3. Add authentication, saved-look persistence, and checkout.
4. Add per-look hotspots so shoppers can identify an item directly on a model.

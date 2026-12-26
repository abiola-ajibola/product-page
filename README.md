# Orbit Product Showcase

Orbit is a responsive product showcase built with Next.js and React Three Fiber. It combines a polished landing page with an interactive 3D preview where visitors can switch between locally bundled glTF models, rotate and zoom the viewer, and play available model animations.

## Features

- Interactive 3D product viewer powered by Three.js
- Product selection with thumbnails and pricing
- Orbit, zoom, loading progress, and animation controls
- Responsive desktop, tablet, and mobile layouts
- Light and dark theme support
- Reduced-motion accessibility support
- Attribution and licensing details for bundled models

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Drei](https://drei.docs.pmnd.rs/)
- [Motion](https://motion.dev/)
- CSS Modules

## Run Locally

### Prerequisites

- Node.js 20 or later
- npm

### Install and start

```bash
git clone https://github.com/abiola-ajibola/product-page.git
cd product-page
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm start      # Run the production build
```

## Project Structure

```text
src/
  app/                  # Landing page, preview route, and global styles
  components/           # Header, product list, hero, and 3D viewer
  data/products.ts      # Product metadata and model attribution
public/
  models/               # Bundled glTF models and textures
  thumbnails/           # Product preview images
```

## Asset Credits

The 3D assets are from their respective creators and are retained under the licenses documented in `src/data/products.ts`. Attribution and license links are also displayed in the product preview.

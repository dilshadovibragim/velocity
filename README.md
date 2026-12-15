# VELOCITY — luxury automotive concept (frontend demo)

Fictional brand concept. All vehicles, specs, prices, bookings and newsletter are **demo data**; nothing is sent anywhere. Data is stored in the browser's localStorage.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```

## Deploy to Netlify
Build command `npm run build`, publish directory `dist`. `netlify.toml` already contains the SPA fallback redirect. No env variables needed.

## Structure
- `src/lib/` — data (`data.js`), localStorage store (`store.js`), SVG car illustration (`CarArt.jsx`)
- `src/components/` — Navbar, Footer, SearchOverlay, VehicleCard, TechTabs, BookingForm, UI helpers
- `src/pages/` — Home, Collection, VehicleDetail, Compare, Favorites, Technology, Experience, Journal, Article, NotFound
- `src/styles.css` — design tokens + styles

## Imagery
No photos are bundled (no remote URLs that could break). Vehicles are rendered by `CarArt.jsx` as layered SVG illustrations. To use real photos or a 3D model, add the files under `public/` and replace `<CarArt>` in `VehicleCard`, `Hero` and `VehicleDetail`.

## Real car photos
Run once on a machine with internet access:
```
npm run photos
```
This downloads high-resolution photos from Wikimedia Commons into `public/cars/` (`hero.jpg`, `v12.jpg`, `r8.jpg`, `e1.jpg`, `gt.jpg`, `s9.jpg`, `x.jpg`) and writes `public/cars/credits.json` (author and license). Commons photos are free-licensed but usually require attribution. Edit the search queries in `scripts/fetch-photos.mjs` to pick different cars, or drop your own files with the same names. Missing photos fall back to SVG illustrations automatically.

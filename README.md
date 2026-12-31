# HYDPOWERS Vite + React clone

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Routes
- `/`
- `/about/`
- `/gallery/`
- `/certificates/`
- `/contact-us/`
- `/products/`
- `/product/:slug/`
- `/blog/`

## Notes
- React Router handles client-side navigation.
- The original homepage's publicly referenced image URLs are used directly from hydpowers.com.
- The supplied `oo.html` was the homepage capture. It did not contain the certificate scans or full page markup for all subpages, so the Certificates page currently has a clearly marked placeholder. Add original scans under `public/images/certificates/` to finish that page.
- Contact form opens the visitor's email application via `mailto:`. A real form submission needs a backend or form service.
- `vercel.json` rewrites every path to `/index.html`, so deep links and refresh work on Vercel.
- The homepage carousel is in `src/components/HeroCarousel.jsx`; its slides are in `src/data/heroSlides.js`.

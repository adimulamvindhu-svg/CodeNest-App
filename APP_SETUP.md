# CodeNest PWA

## Deploy to Vercel

1. Import the project from GitHub into Vercel, or redeploy the connected project after updating the repository.
2. Select Vite, Node 24, build command `npm run build`, and output directory `dist`.
3. Open the HTTPS deployment in Chrome or Edge. Select **Install CodeNest** when the browser offers it, or use the browser's install option.
4. On iPhone, open the site in Safari and select **Share → Add to Home Screen**.

The production build caches the app after the first successful online visit for offline use. Progress is stored on the device and does not sync between devices or browser installations. The install prompt depends on browser support and eligibility.

## Local build

Install Node 24, then run `npm ci`, `npm run build`, and `npm run preview`. Open the local URL shown by Vite. Icons and the service worker are generated during the build.

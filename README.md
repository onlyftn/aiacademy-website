# CI Academy Website

Responsive React + Vite implementation based on the supplied Figma screenshots.

## Pages

- `/`
- `/about-company`
- `/coursetraining`
- `/contact-us`
- `/registration`

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this project folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite, normally `http://localhost:5173`.

## Replace the placeholder images

The current project contains simple SVG placeholders in `public/images/`.

Export your real Figma images/logos as SVG or PNG and replace the corresponding files while keeping the same filenames, or update the paths in `src/App.jsx`.

## Responsive design

The CSS includes desktop, tablet and mobile breakpoints. The navigation becomes a mobile menu below 700px, grids collapse into one column, and registration/course cards become touch-friendly.

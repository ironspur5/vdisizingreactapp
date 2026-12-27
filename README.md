# VDI pricing calculator

Use Node.js 24.15 or later in the 24.x line and run `npm ci`.

- `npm start` runs Vite at http://127.0.0.1:8082 with the checked-in development settings.
- `npm test` runs the component tests once.
- `npm run build` writes the production site to `build/`. The asset path comes from `PUBLIC_URL` and defaults to `/vdicalculator/`.

Build the container with `docker build -t vdi-calculator .` and run it with
`docker run --rm -p 8082:8082 vdi-calculator`. Caddy serves the built site at
`/` and `/vdicalculator/`. No Node.js development server runs in the image.

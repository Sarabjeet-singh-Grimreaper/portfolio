# Sarabjeet Singh — Developer Portfolio

Cinematic dark single-page portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, featuring a subtle, optional **Live Agentic Build** overlay and automated **GitHub Pages** deployment.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Verification

```bash
npm run typecheck
npm run build
npm run preview
```

## Customization

- **Portrait:** Replace `public/portrait.png` with your own cutout portrait (PNG with transparent or dark background). If the file is missing, a clean geometric fallback placeholder renders automatically.
- **Email:** Update `CONTACT_EMAIL` in `src/data/portfolio.ts`.
- **Content:** Edit projects, stats, experience, skills, and links in `src/data/portfolio.ts`.

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml`, which builds `dist/` and deploys automatically to GitHub Pages on pushes to `main` (or manual runs via **Actions**).

### How Vite `base` is resolved (`vite.config.ts`)

1. If `VITE_BASE_PATH` is explicitly set (e.g. `VITE_BASE_PATH="/custom/"`), that value is used.
2. In GitHub Actions, `GITHUB_REPOSITORY` is read automatically:
   - **`<username>.github.io`** repo → `base: '/'` → `https://<username>.github.io/`
   - **Any project repo** (e.g. `portfolio`) → `base: '/portfolio/'` → `https://<username>.github.io/portfolio/`
3. Locally without env vars → `base: './'`.

### Setup Steps

1. Initialize and push this `portfolio/` folder as its **own** GitHub repository (recommended: either `portfolio` or `Sarabjeet-singh-Grimreaper.github.io`), keeping it separate from your profile README repository (`Sarabjeet-singh-Grimreaper/Sarabjeet-singh-Grimreaper`).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or trigger **Deploy Portfolio to GitHub Pages** from the **Actions** tab).

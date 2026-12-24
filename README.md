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

The repository includes `.github/workflows/deploy.yml`, which installs dependencies via `npm ci`, type-checks, builds `dist/`, and deploys automatically to GitHub Pages on pushes to `main` (or manual runs via **Actions**).

`vite.config.ts` is configured with `base: '/portfolio/'` for:
- Repository: `https://github.com/Sarabjeet-singh-Grimreaper/portfolio`
- Site URL: `https://sarabjeet-singh-grimreaper.github.io/portfolio/`

### Enable GitHub Pages

1. Push these changes to the `main` branch.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Confirm the **Deploy Portfolio to GitHub Pages** workflow succeeds in the **Actions** tab.

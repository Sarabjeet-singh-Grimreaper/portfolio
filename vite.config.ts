import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Optional manual override when building outside GitHub Actions, e.g.:
//   VITE_BASE_PATH="/my-portfolio/" npm run build
//   VITE_BASE_PATH="/" npm run build
const DEFAULT_BASE = './';

function resolveBasePath(): string {
  if (process.env.VITE_BASE_PATH) {
    const raw = process.env.VITE_BASE_PATH.trim();
    return raw.endsWith('/') ? raw : `${raw}/`;
  }

  // Automatically provided by GitHub Actions as "<owner>/<repo>"
  const ghRepo = process.env.GITHUB_REPOSITORY;
  if (ghRepo && ghRepo.includes('/')) {
    const [owner, repo] = ghRepo.split('/');
    // Special case: user/org site repository "<username>.github.io" serves at "/"
    if (repo.toLowerCase() === `${owner.toLowerCase()}.github.io` || repo.toLowerCase().endsWith('.github.io')) {
      return '/';
    }
    return `/${repo}/`;
  }

  return DEFAULT_BASE;
}

export default defineConfig({
  plugins: [react()],
  base: resolveBasePath(),
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

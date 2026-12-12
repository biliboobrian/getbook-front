# getbook-front

Application web **PWA installable** (Vite + TypeScript, `vite-plugin-pwa`) qui interroge l'API [getbook-back](../getbook-back).

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173 — /api proxifié vers http://localhost:8000
```

## Build et prévisualisation

```bash
npm run build      # génère dist/ + icônes PWA (depuis public/logo.svg) + service worker
npm run preview    # http://localhost:4173
```

## Configuration

| Variable       | Défaut | Rôle                                                              |
|----------------|--------|-------------------------------------------------------------------|
| `VITE_API_URL` | vide   | URL de l'API. Vide = même origine (`/api`), derrière un reverse proxy |

## Docker (nginx)

```bash
docker build -t getbook-front --build-arg VITE_API_URL=https://api.example.com .
docker run -p 8080:80 getbook-front
```

## PWA

- Manifest et icônes générés au build depuis `public/logo.svg` (`pwa-assets.config.ts`).
- Service worker Workbox : précache de l'app, `NetworkFirst` sur `/api/*`.
- Bouton « Installer » affiché quand le navigateur propose l'installation.
- L'installation nécessite **HTTPS** (ou `localhost`).

# getbook-front

Application web **PWA installable** (Vite + TypeScript, `vite-plugin-pwa`) publiée sur **GitHub Pages**, qui interroge l'API [getbook-back](https://github.com/biliboobrian/getbook-back).

URL : https://biliboobrian.github.io/getbook-front/

## Développement

```bash
npm install
npm run dev        # http://localhost:5173 — /api proxifié vers http://localhost:8000
```

Lancer le back en local (`docker compose up -d` dans getbook-back) pour avoir des résultats.

## Build

```bash
npm run build      # dist/ + icônes PWA (depuis public/logo.svg) + service worker
npm run preview    # http://localhost:4173
```

| Variable       | Défaut | Rôle                                                                 |
|----------------|--------|----------------------------------------------------------------------|
| `VITE_API_URL` | vide   | URL publique de l'API. Vide = même origine (`/api`, proxy Vite en dev) |
| `BASE_PATH`    | `/`    | Sous-chemin de déploiement (fixé automatiquement par le workflow Pages) |

## Déploiement GitHub Pages

Le workflow [.github/workflows/pages.yml](.github/workflows/pages.yml) construit et publie le site à chaque push sur `main`.

Configuration du dépôt GitHub :
1. *Settings → Pages → Build and deployment → Source* : **GitHub Actions**.
2. *Settings → Secrets and variables → Actions → Variables* : `VITE_API_URL` = URL publique **HTTPS** de l'API (ex. `https://api.mondomaine.fr`), puis relancer le workflow.

Le back doit autoriser l'origine `https://biliboobrian.github.io` (variable `ALLOWED_ORIGINS`).

## PWA

- Manifest et icônes générés au build depuis `public/logo.svg` (`pwa-assets.config.ts`).
- Service worker Workbox : précache de l'app, `NetworkFirst` sur les appels `/api/*`.
- Bouton « Installer » affiché quand le navigateur propose l'installation (HTTPS requis).

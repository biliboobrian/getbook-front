import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Sous-chemin de déploiement (ex. /getbook-front/ sur GitHub Pages)
  base: process.env.BASE_PATH || '/',
  server: {
    // En dev, /api est proxifié vers le backend local
    proxy: { '/api': 'http://localhost:8000' },
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      pwaAssets: { config: true, overrideManifestIcons: true },
      manifest: {
        name: 'GetBook',
        short_name: 'GetBook',
        description: 'Recherche via SearXNG',
        lang: 'fr',
        theme_color: '#1f4e79',
        background_color: '#ffffff',
        display: 'standalone',
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/api/') && url.pathname !== '/api/health',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api',
              networkTimeoutSeconds: 10,
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
        ],
      },
      devOptions: { enabled: true, type: 'module' },
    }),
  ],
})

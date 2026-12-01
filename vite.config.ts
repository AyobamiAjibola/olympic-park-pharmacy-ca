import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from "node:fs"
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "preview-indexing-pages",
      configurePreviewServer(server) {
        const dist = path.resolve(server.config.root, server.config.build.outDir)
        server.middlewares.use((req, _res, next) => {
          const pathname = new URL(req.url ?? "/", "http://localhost").pathname
          // Match Vercel's filesystem-first routing before Vite's SPA fallback.
          if (pathname !== "/" && !existsSync(path.join(dist, pathname))) {
            const page = "/_indexing" + pathname.replace(/\/$/, "") + ".html"
            req.url = !pathname.includes(".") && existsSync(path.join(dist, page))
              ? page : "/_indexing/fallback.html"
          }
          next()
        })
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

/** Lists the images that really exist in public/images, so missing ones show placeholders with no 404s. */
function imageManifest(): Plugin {
  const id = 'virtual:images'
  const dir = path.resolve('public/images')
  const walk = (d: string): string[] =>
    fs.existsSync(d)
      ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
          const p = path.join(d, e.name)
          return e.isDirectory() ? walk(p) : /\.(png|jpe?g|webp|avif)$/i.test(e.name) ? [p] : []
        })
      : []
  return {
    name: 'image-manifest',
    resolveId: (s) => (s === id ? '\0' + id : undefined),
    load(s) {
      if (s !== '\0' + id) return
      const files = walk(dir).map((p) => '/' + path.relative(path.resolve('public'), p).split(path.sep).join('/'))
      return `export default ${JSON.stringify(files)}`
    },
    configureServer(server) {
      const refresh = (f: string) => {
        if (!f.startsWith(dir)) return
        const m = server.moduleGraph.getModuleById('\0' + id)
        if (m) server.moduleGraph.invalidateModule(m)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Social previews need absolute URLs. Vercel supplies the domain automatically.
  const site =
    env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  return {
    plugins: [
      react(),
      tailwindcss(),
      imageManifest(),
      { name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('__SITE_URL__', site) },
    ],
  }
})

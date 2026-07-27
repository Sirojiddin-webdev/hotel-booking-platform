// Copies dist/index.html to dist/404.html after build.
// This gives GitHub Pages an SPA fallback so deep links and page
// refreshes on client-side (React Router) routes don't 404.
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = resolve(__dirname, '..', 'dist')

copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))

console.log('postbuild: copied dist/index.html -> dist/404.html')

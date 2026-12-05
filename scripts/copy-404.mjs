import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const indexFile = resolve(dist, 'index.html')
const notFoundFile = resolve(dist, '404.html')

if (!existsSync(indexFile)) {
  console.error('No se encontró dist/index.html. Ejecuta primero npm run build.')
  process.exit(1)
}

copyFileSync(indexFile, notFoundFile)
console.log('404.html generado para GitHub Pages')

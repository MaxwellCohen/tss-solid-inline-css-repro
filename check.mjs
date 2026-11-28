// Renders /styled with the production server build (no HTTP server needed)
// and prints the stylesheet-related tags in <head>.
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { default: server } = await import(pathToFileURL(resolve('dist/server/server.js')).href)
const res = await server.fetch(new Request('http://localhost/styled'))
const html = await res.text()
const head = html.slice(0, html.indexOf('</head>'))
const styles = head.match(/<style[^>]*data-tsr-inline-css[^>]*>[^<]*<\/style>/g) ?? []
const links = head.match(/<link[^>]*rel="stylesheet"[^>]*>/g) ?? []

console.log(`\nGET /styled -> ${res.status}`)
console.log(`inline <style data-tsr-inline-css>: ${styles.length}`)
for (const s of styles) console.log('  ' + s)
console.log(`<link rel="stylesheet">: ${links.length}`)
for (const l of links) console.log('  ' + l)
console.log(links.length ? '\nBUG: CSS is inlined AND linked\n' : '\nOK: CSS inlined, no stylesheet link\n')

import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/solid-start/plugin/vite'
import viteSolid from '@solidjs/vite-plugin'

export default defineConfig({
  plugins: [
    tanstackStart({ server: { build: { inlineCss: true } } }),
    viteSolid({ ssr: true }),
  ],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Allow temporary Cloudflare Tunnel links (https://*.trycloudflare.com) to reach the local dev server.
const allowedHosts = ['.trycloudflare.com']

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  server: { allowedHosts },
  preview: { allowedHosts },
})

import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  // SITE_URL permite cambiar el dominio por entorno.
  site: process.env.SITE_URL || 'https://portfolio-glv.vercel.app',
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
})

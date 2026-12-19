import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Evita que el panel flotante de Vite cubra la vista de revisión.
  devtools: process.env.VITE_DEVTOOLS === '1' ? { apply: 'serve' } : false,
  plugins: [react(), tailwindcss()],
})

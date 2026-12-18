import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // chemins relatifs : le site fonctionne quel que soit le dossier d'hébergement
  base: './',
})

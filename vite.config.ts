import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base '/' — déploiement Netlify/Vercel/local (voir README pour la marche à suivre).
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

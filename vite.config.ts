import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { portfolioMedia } from './plugins/portfolioMedia.ts'

export default defineConfig({
  // Doit correspondre au nom du dépôt : https://ziadelyazidi07.github.io/portfolio/
  // Autre dépôt ou domaine personnalisé : BASE_PATH=/autre-nom/ npm run build
  base: process.env.BASE_PATH ?? '/portfolio/',
  plugins: [react(), tailwindcss(), portfolioMedia()],
  build: {
    // Bibliothèques à part : elles restent en cache quand seul le contenu change.
    rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules/ }] } } },
  },
})

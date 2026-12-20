import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName =
  process.env.GITHUB_REPOSITORY?.split('/')[1] ||
  'MeritSphere_Next-Gen-Scholarship-Management-System'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? `/${repoName}/` : '/',

  plugins: [react()],

  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})

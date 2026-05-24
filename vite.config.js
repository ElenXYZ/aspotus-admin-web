import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5230',
        changeOrigin: true,
      },
      '/catalog': {
        target: 'http://localhost:5230',
        changeOrigin: true,
      },
      '/orders': {
        target: 'http://localhost:5230',
        changeOrigin: true,
      },
    },
  },
})

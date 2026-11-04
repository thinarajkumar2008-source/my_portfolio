import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          three_vendor: ['three', '@react-three/fiber', '@react-three/drei'],
          animation_vendor: ['framer-motion', 'canvas-confetti'],
        }
      }
    }
  }
})

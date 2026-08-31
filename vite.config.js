import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5178 },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        /* Rolldown (Vite 8) only accepts the function form */
        manualChunks(id) {
          /* ids arrive with native separators on Windows */
          const s = id.replace(/\\/g, '/')
          if (!s.includes('node_modules')) return undefined
          if (s.includes('/@react-three/')) return 'r3f'
          if (s.includes('postprocessing')) return 'post'
          if (s.includes('node_modules/three/')) return 'three'
          if (s.includes('/gsap/') || s.includes('/lenis/')) return 'motion'
          return undefined
        },
      },
    },
    },
  base: '/Krishiveda/',
})

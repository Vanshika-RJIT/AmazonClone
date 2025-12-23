import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Vite handles React + Fast Refresh natively - no need for external Babel config
      fastRefresh: true,
    }),
  ],
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'react-spring'],
  },
  build: {
    target: 'es2015',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          redux: ['@reduxjs/toolkit', 'react-redux'],
          ui: ['@mui/material', '@mui/icons-material'],
          animations: ['framer-motion', 'react-spring'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    open: false,
  },
})

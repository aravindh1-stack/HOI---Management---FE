import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    proxy: {
      '/api/chatbot': {
        // Frontend calls /api/chatbot -> proxied to local n8n webhook
        target: 'http://localhost:5678',
        changeOrigin: true,
        secure: false, // local HTTP, no TLS
        rewrite: (path) => path.replace(/^\/api\/chatbot/, '/webhook/chatbot'),
      },
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { inquiryHandler } from './server/inquiries.mjs'

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: 'studio-inquiries',
      configureServer(server) { server.middlewares.use(inquiryHandler()) },
      configurePreviewServer(server) { server.middlewares.use(inquiryHandler()) },
    },
  ],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'

const outputsPath = new URL('./amplify_outputs.json', import.meta.url)
const outputs = existsSync(outputsPath) ? JSON.parse(readFileSync(outputsPath, 'utf8')) : {}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __AMPLIFY_API_URL__: JSON.stringify(outputs.custom?.apiUrl || ''),
  },
  server: {
    allowedHosts: true,
  },
})

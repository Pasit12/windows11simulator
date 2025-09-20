import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  // ถ้าจะ deploy GitHub Pages repo ชื่อ windows11-simulator ค่อยเปิด:
  // base: '/windows11-simulator/',
})

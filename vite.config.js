import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages sirve el sitio en https://neor4d.github.io/Portfolio/,
  // así que los assets del build deben resolverse bajo /Portfolio/.
  base: command === 'build' ? '/Portfolio/' : '/',
}))

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build wyłącznie na potrzeby jednoplikowego Artifactu (podgląd na claude.ai):
// wszystko w jednym bundlu (bez code-splittingu).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-artifact',
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})

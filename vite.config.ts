import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    libInjectCss(),
    dts({tsconfigPath: './tsconfig.app.json',rollupTypes: true})
  ],
  build:{
    rollupOptions:{
      external: ['react','react/jsx-runtime']
    },
    lib:{
      name:'@deanny/uikit',
      entry: ['src/index.ts'],
      formats: ['es'],
    }
  }
})  

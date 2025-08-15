import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import path from 'node:path';
import { fileURLToPath } from 'node:url'
import { glob } from 'glob'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    libInjectCss(),
    dts({tsconfigPath: './tsconfig.app.json',rollupTypes: true})
  ],
  build:{
    rollupOptions:{
      external: ['react','react/jsx-runtime'],
      input: Object.fromEntries(
        glob.sync('src/components/**/*.{ts,tsx}',{
          ignore:["src/components/**/*.d.ts","src/components/**/*.{test,spec}.ts"]
        }).map(file=>[
          path.relative(
            'src/components',
            file.slice(0, file.length - path.extname(file).length)
          ),
          fileURLToPath(new URL(file, import.meta.url))
        ])
      )
    },
    lib:{
      name:'deanny-uikit',
      entry: ['src/components/index.ts'],
      formats: ['es'],
    }
  }
})  

import { brotliCompressSync, gzipSync } from 'node:zlib'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    reportCompressedSize: true,
    rolldownOptions: {
      output: {
        entryFileNames: 'index.js',
      },
    },
  },
  plugins: [{
    name: 'compress-entry',
    apply: 'build',
    generateBundle(_options, bundle) {
      const entry = bundle['index.js']
      this.emitFile({ type: 'asset', fileName: 'index.js.gz', source: gzipSync(entry.code) })
      this.emitFile({ type: 'asset', fileName: 'index.js.br', source: brotliCompressSync(entry.code) })
    },
  }],
})

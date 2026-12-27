import { defineConfig } from 'vite'
//import externalGlobals from 'rollup-plugin-external-globals'

export default defineConfig({
  define: {
    bootstrap: 'window.bootstrap'
  },
//  build: {
//    rollupOptions: {
//      external: ['bootstrap'],  // Tell Rollup not to package bootstrap
//      plugins: [
//        externalGlobals({
//          bootstrap: 'bootstrap'  // Map module name to global variable name
//        })
//      ]
//    }
//  }
});

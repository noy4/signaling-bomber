// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import vue from '@astrojs/vue'
import svelte from '@astrojs/svelte'
import babel from '@rolldown/plugin-babel'
import Icons from 'unplugin-icons/vite'

// https://astro.build/config
export default defineConfig({
  site: 'https://noy4.github.io',
  base: '/signaling-bomber/',
  integrations: [react(), vue(), svelte()],
  vite: {
    plugins: [
      reactSignals(),
      refreshGlobalsForSsr(),
      Icons({ compiler: 'astro' })
    ]
  }
})

// Makes a component re-render when a .value it read changes, without calling
// useSignals() by hand. Vite 8 runs on Rolldown, so the Babel step comes from
// @rolldown/plugin-babel rather than vite-plugin-babel.
function reactSignals() {
  return babel({
    plugins: ['module:@preact/signals-react-transform']
  })
}

// plugin-vue hands the SFC to OXC with the dev server's global oxc options, so
// when @vitejs/plugin-react is present, Vue components pick up React Refresh
// calls ($RefreshSig$) even in the SSR module. The client gets the real
// runtime; the dev server process does not, and rendering the page fails.
// Stubbing them here keeps React's fast refresh on the client intact.
// https://github.com/vitejs/vite-plugin-vue/issues/798
function refreshGlobalsForSsr() {
  // A .mjs file cannot use `declare global`; this JSDoc cast gives the two
  // properties a type without turning off checking for the rest of the file.
  const globals = /** @type {typeof globalThis & {
   *   $RefreshSig$: () => (type: unknown) => unknown
   *   $RefreshReg$: (type: unknown, id?: string) => void
   * }} */ (globalThis)

  return {
    name: 'refresh-globals-for-vue-ssr',
    apply: 'serve',
    configureServer() {
      globals.$RefreshSig$ = () => (type) => type
      globals.$RefreshReg$ = () => { }
    }
  }
}

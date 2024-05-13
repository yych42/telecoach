import adapter from '@sveltejs/adapter-auto'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { generateSW } from './pwa.mjs'

/** @type {import('@sveltejs/kit').Config} */
const config = {
    extensions: ['.svelte'],
    preprocess: [vitePreprocess({})],
    kit: {
        adapter: adapter(),
        serviceWorker: {
            register: false
        },
        files: {
            serviceWorker: generateSW ? undefined : 'src/prompt-sw.ts'
        }
    }
}

export default config

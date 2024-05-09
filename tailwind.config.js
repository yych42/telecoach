import daisyui from 'daisyui'
import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
const config = {
    content: ['./src/**/*.{html,js,svelte,ts}'],
    theme: {},
    plugins: [forms, daisyui],
    daisyui: {
        themes: ['light'],
        logs: false
    }
}

module.exports = config

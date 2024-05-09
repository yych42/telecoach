import { prettier, runkai, svelte, tailwind } from '@runkai/eslint-config'

export default runkai(
    {
        ignores: ['sweep.yaml', '.github/**/*.yml']
    },
    svelte,
    tailwind,
    prettier
)

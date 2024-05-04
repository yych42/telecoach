import antfu from '@antfu/eslint-config'

export default antfu(
  {
    stylistic: true,
    svelte: true,
    typescript: {
      tsconfigPath: 'tsconfig.json',
    },
    formatters: {
      /**
       * Format CSS, LESS, SCSS files, also the `<style>` blocks in Vue
       * By default uses Prettier
       */
      css: true,
      /**
       * Format HTML files
       * By default uses Prettier
       */
      html: true,
      /**
       * Format Markdown files
       * Supports Prettier and dprint
       * By default uses Prettier
       */
      markdown: 'prettier',
    },
  },
  {
    files: ['**/*.svelte'],
    rules: {
      'style/indent-binary-ops': 'off',
    },
  },
  {
    rules: {
      'node/prefer-global/process': ['error', 'always'],
    },
  },
)

import antfu from '@antfu/eslint-config'

export default antfu(
  {
    stylistic: {
      indent: 2,
      jsx: true,
      quotes: 'single',
      semi: false,
    },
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
    name: 'runkai/svelte',
    files: ['**/*.svelte'],
    rules: {
      'style/indent-binary-ops': 'off',
      'svelte/html-self-closing': ['error', 'always'],
      'svelte/first-attribute-linebreak': [
        'error',
        {
          multiline: 'below',
          singleline: 'beside',
        },
      ],
      'svelte/sort-attributes': 'error',
      'svelte/shorthand-directive': [
        'error',
        {
          prefer: 'always',
        },
      ],
      'svelte/shorthand-attribute': [
        'error',
        {
          prefer: 'always', // "never"
        },
      ],
      'svelte/no-extra-reactive-curlies': 'error',
      'svelte/prefer-destructured-store-props': 'error',
      'svelte/block-lang': [
        'error',
        {
          enforceScriptPresent: false,
          enforceStylePresent: false,
          script: ['ts', null],
          style: null,
        },
      ],
      'svelte/no-ignored-unsubscribe': 'error',
      'svelte/no-immutable-reactive-statements': 'error',
      'svelte/no-inline-styles': [
        'error',
        {
          allowTransitions: false,
        },
      ],
      'svelte/require-event-dispatcher-types': 'error',
      'svelte/require-optimized-style-attribute': 'error',
      'svelte/require-stores-init': 'error',
      'svelte/no-target-blank': 'error',
      'svelte/infinite-reactive-loop': 'error',
      'svelte/no-dom-manipulating': 'error',
      'svelte/no-dupe-on-directives': 'error',
      'svelte/no-reactive-reassign': 'error',
      'svelte/no-store-async': 'error',
      'svelte/require-store-reactive-access': 'error',
      'svelte/valid-prop-names-in-kit-pages': 'error',
    },
  },
  {
    name: 'runkai/typescript',
    files: ['**/*.ts'],
    rules: {
      'require-await': 'off',
      'ts/require-await': 'error',
      'no-return-await': 'off',
      'ts/return-await': 'error',
    },
  },
  {
    name: 'runkai/global',
    rules: {
      'node/prefer-global/process': ['error', 'always'],
    },
  },
)

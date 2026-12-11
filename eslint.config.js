import gts from 'gts';

export default [
  {ignores: ['build/', 'dist/', 'storybook-static/']},
  ...gts,
  {
    files: ['eslint.config.js'],
    languageOptions: {sourceType: 'module'},
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {parserOptions: {project: false}},
    rules: {
      'n/no-unpublished-import': 'error',
      // Retain the lint checks used before the GTS upgrade.
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-unsafe-function-type': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', {caughtErrors: 'none'}],
    },
  },
];

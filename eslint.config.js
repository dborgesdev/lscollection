import js from '@eslint/js'
import tseslint from 'typescript-eslint'
export default tseslint.config(js.configs.recommended, ...tseslint.configs.recommended, {
  files: ['scripts/*.{cjs,mjs}'],
  languageOptions: { globals: { process: 'readonly', URL: 'readonly', URLSearchParams: 'readonly', console: 'readonly', require: 'readonly' } },
  rules: { '@typescript-eslint/no-require-imports': 'off' },
}, {
  files: ['scripts/browser-qa.cjs'],
  languageOptions: { globals: { document: 'readonly', innerWidth: 'readonly', getComputedStyle: 'readonly' } },
})

import nextVitals from 'eslint-config-next/core-web-vitals'
import prettierConfig from 'eslint-config-prettier'
import prettier from 'eslint-plugin-prettier'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import icons from './eslint/icons-plugin.mjs'

const config = [
  { ignores: ['**/storybook-static/', '**/.next/', '**/node_modules/'] },
  ...nextVitals,
  prettierConfig,
  {
    plugins: {
      prettier,
      'simple-import-sort': simpleImportSort,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'prettier/prettier': ['error'],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [['^\\u0000', '^@?\\w', '^[^.]', '^\\.']],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },
  {
    files: ['src/icons/*.svg'],
    plugins: { icons },
    processor: 'icons/svg',
  },
]

export default config

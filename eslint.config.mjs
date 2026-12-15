import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettierConfig from 'eslint-config-prettier'
import prettier from 'eslint-plugin-prettier'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import icons from './eslint/icons-plugin.mjs'

const config = [
  {
    ignores: [
      '**/storybook-static/',
      '**/.next/',
      '**/node_modules/',
      '**/coverage/',
      '.remember/',
    ],
  },
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  {
    plugins: {
      prettier,
      'simple-import-sort': simpleImportSort,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      // Type-aware rules (e.g. await-thenable)
      parserOptions: {
        projectService: {
          // Files outside tsconfig (dot-folders and root config files)
          allowDefaultProject: [
            '.storybook/*.ts',
            '.storybook/*.tsx',
            '*.js',
            '*.mjs',
            'eslint/*.mjs',
            'tests/*.js',
          ],
        },
      },
    },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      'prettier/prettier': ['error'],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [['^\\u0000', '^@?\\w', '^[^.]', '^\\.']],
        },
      ],
      'simple-import-sort/exports': 'error',
      // Destructuring a prop only to keep it out of `...rest` is intentional
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { ignoreRestSiblings: true },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/await-thenable': 'error',
      'no-debugger': 'error',
      'no-eval': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-alert': 'error',
      '@typescript-eslint/only-throw-error': 'error',
      'no-unused-expressions': 'error',
      'no-param-reassign': 'error',
      'no-else-return': 'error',
      'no-lonely-if': 'error',
      'no-useless-return': 'error',
      'max-depth': ['error', 4],
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: true },
      ],
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
    },
  },
  {
    // Exported props interfaces intentionally extend HTML attributes
    // without adding members (public API surface).
    rules: {
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },
  {
    // Stories and tests use alert() as a throwaway click handler
    files: ['src/stories/**', 'tests/**'],
    rules: { 'no-alert': 'off' },
  },
  {
    files: ['src/icons/*.svg'],
    plugins: { icons },
    processor: 'icons/svg',
  },
]

export default config

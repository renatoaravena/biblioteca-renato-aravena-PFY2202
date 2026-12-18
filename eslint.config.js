import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['dist', 'coverage', 'coverage-e2e', '.nyc_output', 'public/mockServiceWorker.js'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    plugins: { react, 'react-hooks': reactHooks },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      // Reglas propias del proyecto
      'no-console': 'warn',
      'no-unused-vars': 'error',
      eqeqeq: 'error',
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },
  {
    // Pruebas con Jest
    files: ['src/**/*.test.{js,jsx}', 'src/setupTests.js', 'src/test-utils.jsx'],
    languageOptions: { globals: { ...globals.jest, ...globals.node } },
  },
  {
    // Pruebas E2E con Cypress
    files: ['cypress/**/*.js'],
    languageOptions: {
      globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' },
    },
  },
  {
    // Archivos de configuración que corren en Node
    files: ['*.config.{js,cjs}', 'babel.config.cjs'],
    languageOptions: { globals: { ...globals.node } },
  },
];

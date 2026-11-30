import eslint from '@eslint/js';
import { defineConfig, includeIgnoreFile } from 'eslint/config';

import path from 'node:path';

import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactPerfPlugin from 'eslint-plugin-react-perf';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig([
  includeIgnoreFile(gitignorePath),
  {
    name: 'global ignore',
    // If ignores is used without any other keys in the configuration object,
    // then the patterns act as global ignores.
    ignores: []
  },
  {
    files: [`**/*.{js,jsx,cjs,mjs,ts,tsx}`]
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintReact.configs.recommended,
  reactPerfPlugin.configs.flat['recommended'],
  {
    plugins: { 'react-hooks': reactHooksPlugin },
    settings: {
      // version config for eslint-plugin-react
      react: {
        version: 'detect'
      }
    }
  },
  prettierRecommended,
  {
    name: 'src and test rules',
    files: ['packages/*/+(src|test)/**/*'],
    languageOptions: {
      globals: {
        ...globals.browser,
        process: 'readonly'
      }
    },
    rules: {
      'no-console': 'error',
      'prefer-object-spread': 'warn',
      'react-hooks/rules-of-hooks': 'error',
      '@eslint-react/exhaustive-deps': 'off',
      '@eslint-react/no-clone-element': 'off',
      '@eslint-react/no-children-map': 'off',
      '@eslint-react/no-context-provider': 'off',
      '@eslint-react/set-state-in-effect': 'off',
      '@eslint-react/no-use-context': 'off',
      '@eslint-react/use-state': 'off',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { ignoreRestSiblings: true, args: 'none', caughtErrors: 'none' }
      ]
    }
  },
  {
    name: 'tests',
    files: [`packages/*/test/**`],
    languageOptions: {
      globals: {
        ...globals.node
      }
    },
    rules: {
      'react/prop-types': 'off',
      'react/display-name': 'off',
      'react-perf/jsx-no-new-object-as-prop': 'off',
      'react-perf/jsx-no-new-function-as-prop': 'off',
      'react-perf/jsx-no-new-array-as-prop': 'off',
      '@eslint-react/no-nested-component-definitions': 'off'
    }
  },
  {
    // rules for everybody else
    ignores: [`packages/*/+(src|test)/**`],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  }
]);

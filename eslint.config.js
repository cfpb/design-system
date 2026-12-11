// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';

// Run `npx @eslint/config-inspector` to inspect the config.
import { defineConfig } from 'eslint/config';

import globals from 'globals';
import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import jsdoc from 'eslint-plugin-jsdoc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactPlugin from 'eslint-plugin-react';
import pluginPlaywright from 'eslint-plugin-playwright';
import eslintConfigPrettier from 'eslint-config-prettier';
import { configs as eslintPluginLit } from 'eslint-plugin-lit';
import { configs as eslintPluginWc } from 'eslint-plugin-wc';
import vitestGlobals from 'eslint-plugin-vitest-globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  {
    ignores: [
      '.yarn/',
      'docs/_site/',
      'docs/dist/',
      'test/unit-test-coverage/',
      'packages/cfpb-design-system/dist/',
      // Types only
      '**/*.d.ts',
    ],
  },
  js.configs.recommended,
  importPlugin.flatConfigs.recommended,
  jsdoc.configs['flat/recommended'],
  jsxA11y.flatConfigs.recommended,
  reactPlugin.configs.flat.recommended,
  {
    files: ['test/**'],
    extends: [pluginPlaywright.configs['flat/recommended']],
  },
  eslintPluginLit['flat/recommended'],
  eslintPluginWc['flat/recommended'],
  vitestGlobals.configs['flat/recommended'], // Prettier always last
  eslintConfigPrettier,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      'import/resolver': {
        node: {
          paths: ['src'],
          extensions: ['.js', '.ts', '.d.ts', '.tsx'],
        },
        typescript: {
          // Solves an issue with package.json `exports`
          // See https://github.com/cfpb/design-system/pull/2133
        },
      },
      react: {
        version: '19',
      },
      jsdoc: {
        structuredTags: {
          fires: {
            name: 'text',
          },
        },
      },
    },
    // Some plugins are automatically included.
    // plugins: {},
    rules: {
      'jsdoc/require-hyphen-before-param-description': 'warn',
      'jsdoc/check-tag-names': [
        'warn',
        {
          definedTags: ['tag', 'slot'],
        },
      ],
      'no-console': ['warn'],
      'no-use-before-define': ['error', 'nofunc'],
      'no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
        },
      ],
      'no-var': ['error'],
      'prefer-const': ['error'],
      radix: ['error'],
    },
  },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['**/*.ts', '**/*.tsx'],
  })),
  ...storybook.configs['flat/recommended'],
]);

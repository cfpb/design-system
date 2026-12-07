import { fileURLToPath } from 'node:url';
import path, { dirname } from 'path';
import { defineMain } from '@storybook/web-components-vite/node';
import { mergeConfig } from 'vite';

export default defineMain({
  stories: [
    '../packages/cfpb-design-system/src/elements/**/*.stories.@(js|ts)',
  ],

  addons: [
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook/addon-a11y'),
  ],

  framework: {
    name: getAbsolutePath('@storybook/web-components-vite'),
    // Upgrading to Storybook 11 means we no longer need cem-analyzer and wctoolkit
    // because that functionality is not built in. Docgen now will read component source
    // using `@tag` JSDoc to build the argTypes, controls, and code panel example
  },

  docs: {
    defaultName: 'Overview',
  },

  staticDirs: [
    {
      from: '../packages/cfpb-design-system/src/components/cfpb-icons/icons',
      to: '/icons',
    },
    {
      from: '../docs/fonts',
      to: '/fonts',
    },
    {
      from: '../packages/cfpb-design-system/src/base',
      to: '/base',
    },
  ],

  viteFinal: async (config, { configType }) => {
    return mergeConfig(config, {
      // In dev the iframe is at /iframe.html so ./icons -> /icons/
      // In prod the iframe is at /design-system/web-components/iframe.html
      // so ./icons/ -> /design-system/web-components/icons which matches the
      // staticDirs output path once the build is served at that base
      base: configType === 'PRODUCTION' ? '/design-system/web-components' : '/',
      css: {
        transformer: 'lightningcss',
      },
      // Vitest turns off Vite's dep discovery so any Lit entry point missing from the
      // pre-bundle is served from node_modules and loads a second lit-html. AKA
      // "Multipe versions of Lit loaded".
      optimizeDeps: {
        include: [
          'lit/directive-helpers.js',
          'lit/directives/if-defined.js',
          'tippy.js',
        ],
      },
      resolve: {
        alias: {
          '@cfpb/cfpb-design-system': path.resolve(
            process.cwd(),
            'packages/cfpb-design-system',
          ),
        },
      },
    });
  },
});

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

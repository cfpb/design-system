import { definePreview } from '@storybook/web-components-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonVitest from '@storybook/addon-vitest';
import './preview.scss';
import themeCFPB from './themeCFPB';

/**
 * Remove indendtation from rows of text that Lit returns so code snippets
 * look nice.
 * @param {string} text - Text to remove
 * @returns {string} The remvoed leading indendtation
 */
function removeLeadingIndent(text: string): string {
  const rows = text.split('\n');
  const indentations = rows
    .filter((row) => row.trim())
    .map((row) => row.match(/^ */)![0].length);
  const indentation = Math.min(...indentations);
  return rows.map((row) => row.slice(indentation)).join('\n');
}

/**
 * A custom renderer pulls its code example from the renderer's source.
 * Lit renders as html with args filled in as JS literal.
 * This gives use the code a user of the web components would write.
 * Storybook default renderer don't change.
 * @param {string} snippet - The code example
 * @returns {string} The code example as plain HTML
 */
function fixRenderTemplate(snippet: string): string {
  const renderer = snippet.trim().match(/^(?:html)?`([\s\S]*)`$/);
  if (!renderer) return snippet;
  return removeLeadingIndent(
    renderer[1].replace(/\$\{'([^'\\]*)'\}/g, '$1'),
  ).trim();
}

/**
 * Get bool attr to show up as `disabled` vs `disabled=""` in the code snippet
 * Since we no longer have argTypes this works on the snippet text only.
 * Our Web Components don't use attr that require an empty string.
 * @param {string} example - The shown HTML
 * @returns {string} The code example with the boolean attr without empty strings
 */
function plainBooleanAttr(example: string): string {
  return example.replace(/<[^>]+>/g, (tag) =>
    tag.replace(/(\s[^\s=/>]+)=""/g, '$1'),
  );
}

/**
 * Fix the code preview
 * @param {string} snippet - The code example
 * @returns {string} The fixed code example
 */
function fixedCodeExample(snippet: string): string {
  return plainBooleanAttr(fixRenderTemplate(snippet));
}

/**
 * Keeping the old workaround for prop and attr names. Since Web Components
 * we favor attr. Docgen gives a property a row whenever an attr has a different name.
 * So, hide the props rows in the control panel and table. Attr are never camelCase
 * so give a prop a lowercase or kebab-case `attribute` (like in `cfpb-tagline`).
 * That will also hide `state: true` props.
 */
const camelCaseProps = /^[a-z]+[A-Z]/;

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonVitest()],

  parameters: {
    controls: {
      exclude: camelCaseProps,
      disableSaveFromUI: true,
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },

    docs: {
      theme: themeCFPB,
      controls: { exclude: camelCaseProps },
      source: {
        transform: fixedCodeExample,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
});

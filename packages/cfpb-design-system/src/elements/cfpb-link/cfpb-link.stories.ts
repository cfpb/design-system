/// <reference types="vite/client" />
import { html } from 'lit';
import preview from '../../../../../.storybook/preview';
import { CfpbLink } from './index.js';

CfpbLink.init();

const meta = preview.meta({
  title: 'Web Components/cfpb-link',
  component: 'cfpb-link',
  tags: ['autodocs'],
  args: {
    'default-slot': '<a href="#">Learn more about mortgages</a>',
  },
});

export const Default = meta.story();

export const External = meta.story({
  args: {
    'link-variant': 'external',
    'default-slot': '<a href="#">Visit an external site</a>',
  },
});

export const Download = meta.story({
  args: {
    'link-variant': 'download',
    'default-slot': '<a href="#">Download the report</a>',
  },
});

export const NavRight = meta.story({
  args: {
    'link-variant': 'nav-right',
    'default-slot': '<a href="#">Next page</a>',
  },
});

export const NavLeft = meta.story({
  args: {
    'link-variant': 'nav-left',
    'default-slot': '<a href="#">Previous page</a>',
  },
});

export const InLine = meta.story({
  args: {
    inline: true,
    'default-slot': '<a href="#">an inline link</a>',
  },
  decorators: [
    (story) => html`
      <p>
        Body copy that runs on for a while and contains ${story()} in the middle
        of a sentence.
      </p>
    `,
  ],
});

// `size=h4` sets the link at h4. `color-theme="dark"` makes the link color black
export const HeadingSized = meta.story({
  args: {
    size: 'h4',
    'color-theme': 'dark',
    'no-underline': true,
    'default-slot': '<a href="#">Paying for college</a>',
  },
});

// Adjacent links use top border. Below tablet break points each one stacks. In a cfpb-list the list drops
// the top border of every link except the first.
export const AdjacentLinks = meta.story({
  render: () => html`
    <cfpb-link><a href="#">Mortgages</a></cfpb-link>
    <cfpb-link><a href="#">Credit cards</a></cfpb-link>
    <cfpb-link><a href="#">Student loads</a></cfpb-link>
  `,
});

// Set by hand on the first link of a stack where there is no other links
export const NoTopBorder = meta.story({
  args: {
    'no-top-border': true,
    'default-slot': '<a href="#">Mortgages</a>',
  },
});

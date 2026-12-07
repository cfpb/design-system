import { LitElement } from 'lit';
import { defineComponent } from '../utilities/shared-config';
import { MixinLink } from './mixin-link';

/**
 * @tag cfpb-link
 * @slot - Slot for the link text.
 * @property {string} linkText - Text of the slotted link.
 * @property {object} linkAttributes - The attr on the slotted link.
 * @property {string} linkVariant - The type of link it is. EG external, download, etc.
 * @property {string} size - The size of the link EG h4. When omitted its the normal size.
 * @property {string} colorTheme - Color of the link. Taks `dark`.
 * @property {boolean} noUnderline - Removes the underline except when hovering.
 * @property {boolean} noTopBorder - Removes the top border on mobile.
 * @property {boolean} inline - Whether the link is an inline link.
 */
export class CfpbLink extends MixinLink(LitElement) {
  render() {
    return this.renderLink();
  }

  static init() {
    defineComponent('cfpb-link', CfpbLink);
  }
}

import { LitElement, html, css, unsafeCSS } from 'lit';
import { defineComponent } from '../utilities/shared-config';
import styles from './styles.component.scss?inline';
import { CfpbIcon } from '../cfpb-icon';

// The validation states are error, warning, or success.
const VALID_VALIDATION = ['error', 'warning', 'success'];

/**
 * @tag cfpb-checkbox-icon
 * @property {boolean} borderless - Whether the checkbox has a border or not.
 * @property {boolean} checked - Whether the checkbox is checked or not.
 * @property {boolean} disabled - Whether the checkbox is disabled or not.
 * @property {string} validation - Validation style: error, warning, success.
 */
export class CfpbCheckboxIcon extends LitElement {
  static styles = css`
    ${unsafeCSS(styles)}
  `;

  #hover;
  #focus;

  static properties = {
    borderless: { type: Boolean, reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    validation: { type: String, reflect: true },
  };

  constructor() {
    super();
    this.borderless = false;
    this.checked = false;
    this.disabled = false;
    this.validation = '';
    this.#hover = false;
    this.#focus = false;
  }

  /**
   * Ensure the validation value is valid, and fall back to a default if not.
   * @returns {string|undefined} A valid validation value string, or undefined.
   */
  get #validValidation() {
    return VALID_VALIDATION.includes(this.validation)
      ? this.validation
      : undefined;
  }

  /**
   * The parent calls this when cursor enters it.
   * If disabled, does nothing. Otherwise shows `:hover`
   */
  mouseover() {
    if (!this.disabled) {
      this.#hover = true;
      this.requestUpdate();
    }
  }

  /**
   * The parent calls this when the cursor leaves.
   * Removes `:hover`.
   */
  mouseleave() {
    this.#hover = false;
    this.requestUpdate();
  }

  /**
   * Parent calls this when its input gets focus. Does nothing when disabled.
   * Shows `:focus` but isn't actually moving focus.
   */
  focus() {
    if (!this.disabled) {
      this.#focus = true;
      this.requestUpdate();
    }
  }

  /**
   * Parent calls this when input loses focus.
   * Remove `:focus`
   */
  blur() {
    this.#focus = false;
    this.requestUpdate();
  }

  #computeClassString() {
    return [
      'cfpb-checkbox-icon',
      this.checked && 'checked',
      this.disabled && 'disabled',
      this.borderless && 'borderless',
      this.#validValidation && `validation-${this.#validValidation}`,
      this.#hover && 'hover',
      this.#focus && 'focus',
    ]
      .filter(Boolean)
      .join(' ');
  }

  render() {
    return html`
      <span class=${this.#computeClassString()} ?disabled=${this.disabled}>
        <cfpb-icon name="approved"></cfpb-icon>
      </span>
    `;
  }

  static init() {
    CfpbIcon.init();
    defineComponent('cfpb-checkbox-icon', CfpbCheckboxIcon);
  }
}

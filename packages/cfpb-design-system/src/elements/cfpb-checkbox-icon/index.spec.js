import { mount, cleanup } from '../../../../../test/plugins/element-helpers.js';
import { CfpbCheckboxIcon } from './index.js';

CfpbCheckboxIcon.init();

/**
 * Get the class list from the component's inner `<span>`
 * @param {HTMLElement} elm - The element
 * @returns {Array<string>} The classes on the `<span>`
 */
const spanclasses = (elm) => [
  ...elm.shadowRoot.querySelector('span').classList,
];

describe('cfpb-checkbox-icon', () => {
  afterEach(cleanup);

  it('renders unchecked with only the base class', async () => {
    const elm = await mount('cfpb-checkbox-icon');

    expect(spanclasses(elm)).toEqual(['cfpb-checkbox-icon']);
  });

  it('renders the check icon and hides it with styles', async () => {
    const elm = await mount('cfpb-checkbox-icon');
    const icon = elm.shadowRoot.querySelector('cfpb-icon');

    expect(icon.getAttribute('name')).toBe('approved');
  });
});

describe('state classes', () => {
  it.each([
    ['checked', 'checked'],
    ['disabled', 'disabled'],
    ['borderless', 'borderless'],
  ])('add %s class', async (attribute, className) => {
    const elm = await mount('cfpb-checkbox-icon', {
      attributes: { [attribute]: true },
    });

    expect(spanclasses(elm)).toContain(className);
  });

  it('multiple states', async () => {
    const elm = await mount('cfpb-checkbox-icon', {
      attributes: { checked: true, borderless: true },
    });

    expect(spanclasses(elm)).toEqual(
      expect.arrayContaining(['checked', 'borderless']),
    );
  });

  it('put disabled on the inner `<span`', async () => {
    const elm = await mount('cfpb-checkbox-icon', {
      attributes: { disabled: true },
    });

    expect(elm.shadowRoot.querySelector('span').hasAttribute('disabled')).toBe(
      true,
    );
  });

  describe('validation', () => {
    it.each(['error', 'warning', 'success'])(
      'create the %s validation class',
      async (validation) => {
        const elm = await mount('cfpb-checkbox-icon', {
          attributes: { validation },
        });

        expect(spanclasses(elm)).toContain(`validation-${validation}`);
      },
    );

    it.each(['', 'not-a-state'])(
      'doesnt add validation class for %p',
      async (validation) => {
        const elm = await mount('cfpb-checkbox-icon', {
          attributes: { validation },
        });

        expect(spanclasses(elm).some((c) => c.startsWith('validation-'))).toBe(
          false,
        );
      },
    );
  });

  describe('focus and hover', () => {
    it('put hover on when mouse cursor enters, remove it when it leaves', async () => {
      const elm = await mount('cfpb-checkbox-icon');

      elm.mouseover();
      await elm.updateComplete;
      expect(spanclasses(elm)).toContain('hover');

      elm.mouseleave();
      await elm.updateComplete;
      expect(spanclasses(elm)).not.toContain('hover');
    });

    it('add focus class on focus and leave it on blur', async () => {
      const elm = await mount('cfpb-checkbox-icon');

      elm.focus();
      await elm.updateComplete;
      expect(spanclasses(elm)).toContain('focus');

      elm.blur();
      await elm.updateComplete;
      expect(spanclasses(elm)).not.toContain('focus');
    });

    it.each(['mouseover', 'focus'])('ignore %s if disabled', async (method) => {
      const elm = await mount('cfpb-checkbox-icon', {
        attributes: { disabled: true },
      });

      elm[method]();
      await elm.updateComplete;

      expect(spanclasses(elm)).not.toContain(
        method === 'mouseover' ? 'hover' : 'focus',
      );
    });
  });

  it('reg the icon', () => {
    expect(customElements.get('cfpb-icon')).toBeDefined();
  });
});

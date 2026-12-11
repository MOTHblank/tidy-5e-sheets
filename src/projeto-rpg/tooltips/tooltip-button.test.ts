import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TooltipButton } from './TooltipButton';

describe('Quadrone action tooltip trigger', () => {
  it('preserves the native button and action semantics without a wrapper or competing title', () => {
    const html = renderToStaticMarkup(createElement(TooltipButton, {
      type: 'button', className: 'button button-icon-only', 'aria-label': 'Fixar nos favoritos',
      'aria-pressed': false, 'aria-describedby': 'existing',
    }, '★'));
    expect(html).toMatch(/^<button .*?>★<\/button>$/);
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('aria-describedby="existing"');
    expect(html).not.toContain('title=');
  });

  it('keeps disabled semantics and a native fallback using the explicit title', () => {
    const html = renderToStaticMarkup(createElement(TooltipButton, {
      type: 'button', disabled: true, title: 'Gastar espaço', 'aria-label': 'Gastar',
    }));
    expect(html).toContain('disabled=""');
    expect(html).toContain('title="Gastar espaço"');
    expect(html).toContain('aria-label="Gastar"');
  });
});

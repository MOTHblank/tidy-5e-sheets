import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FavoriteReference } from './FavoriteReference';
import { TidyTooltip } from './TooltipPortal';

const renderFavorite = (enabled: boolean, text?: string) => renderToStaticMarkup(
  createElement(FavoriteReference, {
    enabled, theme: 'theme-light', name: 'Benção', text,
    buttonProps: { type: 'button', className: 'favorite-button', 'aria-label': 'Ver Benção', title: 'Benção · Magia' },
    children: 'Benção',
  }),
);

describe('favorite reference trigger', () => {
  it('keeps the native favorite button structure and label without a duplicate title', () => {
    expect(renderFavorite(true, 'Descrição do Host')).toBe(
      '<button type="button" class="favorite-button" aria-label="Ver Benção">Benção</button>',
    );
  });

  it('keeps the ordinary title when disabled or no reference is available', () => {
    const fallback = renderFavorite(false, 'Descrição do Host');
    expect(fallback).toContain('title="Benção · Magia"');
    expect(renderFavorite(true)).toBe(fallback);
    expect(renderFavorite(true, '  \n')).toBe(fallback);
  });

  it('preserves the legacy trigger wrapper and does not render a tooltip before interaction', () => {
    expect(renderToStaticMarkup(createElement(TidyTooltip, { content: 'Detalhes', children: 'Valor' }))).toBe(
      '<span style="display:inline-flex;align-items:center">Valor</span>',
    );
  });
});

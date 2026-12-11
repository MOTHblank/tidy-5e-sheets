import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { SpellbookFilters } from './components/SpellbookFilters';

it('renders independent included and excluded spell filters with full accessible labels', () => {
  const markup = renderToStaticMarkup(createElement(SpellbookFilters, {
    filters: { ritual: true, concentration: false, prepared: true },
    onChange: () => {}, hasRitual: true, hasPreparation: true,
  }));
  expect(markup).toMatch(/aria-label="Ritual" aria-pressed="true"/);
  expect(markup).toMatch(/aria-label="Concentração" aria-pressed="mixed" aria-description="Excluindo/);
  expect(markup).toMatch(/aria-pressed="true">Preparadas/);
  expect(markup).toMatch(/aria-pressed="false">Todas/);
});

it('keeps a stale selection visible so the viewer can always clear it', () => {
  const markup = renderToStaticMarkup(createElement(SpellbookFilters, {
    filters: { ritual: false, prepared: false },
    onChange: () => {}, hasRitual: false, hasPreparation: false,
  }));
  expect(markup).toMatch(/aria-label="Ritual" aria-pressed="mixed"/);
  expect(markup).toMatch(/aria-pressed="true">Não preparadas/);
});

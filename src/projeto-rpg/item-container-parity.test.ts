/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Quadrone item and container layout', () => {
  it.each(['TidyItemSheet', 'TidyContainerSheet'])('%s uses upstream item layout selectors', (name) => {
    const sheet = source(`./sheets/${name}.tsx`);
    for (const part of ['itemLayout', 'sidebar theme-dark', 'item-content', 'document-name', 'item-header-summary', 'golden-fade', 'ItemArtwork']) {
      expect(sheet).toContain(part);
    }
    expect(sheet).not.toContain('sheet-header flexcol');
  });

  it('shares the item frame and retains host currency handling', () => {
    expect(source('./sheets/item/ItemArtwork.tsx')).toContain('viewBox="0 0 112 107"');
    const container = source('./sheets/TidyContainerSheet.tsx');
    expect(container).toContain('className="currencies"');
    expect(container).toContain('resolveContainerCurrencyEdit(container.currency, currencyDraft)');
    expect(container.split('container-quantity-column').length - 1).toBe(2);
    expect(container.split('container-weight-column').length - 1).toBe(2);
  });
});


it('renders host activity controls separately from definition editing', () => {
  const sheet = source('./sheets/TidyItemSheet.tsx');
  const activities = source('./sheets/item/ItemActivitiesTab.tsx');
  expect(sheet).toContain('<ItemActivitiesTab');
  expect(activities).toContain('renderActivityControls?.(entry)');
  expect(activities).toContain('!renderActivityControls && onUseActivity');
  expect(activities).toContain('data-tidy-sheet-part="activity-table-row"');
  expect(activities).toContain('data-activity-id={entry.id}');
  expect(activities).toContain('active === entry.id && hasControls');
  expect(sheet).toContain('const unlocked = canEdit && onChange !== undefined && editMode');
});


it('accepts a native advancement panel independently of definition editing', () => {
  const sheet = source('./sheets/TidyItemSheet.tsx');
  expect(sheet).toContain('advancementPanel != null &&');
  expect(sheet).toContain('<ItemAdvancementTab');
  const tab = source('./sheets/item/ItemAdvancementTab.tsx');
  expect(tab).toContain('data-tidy-sheet-part="advancement-table-row"');
  expect(tab).toContain('advancement-cell-context');
  expect(tab).toContain('advancementSections(entries)');
  expect(sheet).toContain('initialTab === \'advancement\'');
  expect(sheet).toContain('const unlocked = canEdit && onChange !== undefined && editMode');
});


it('uses responsive item effect duration cells and keeps the declared duration in the summary', () => {
  const effects = source('./sheets/item/ItemEffectsTab.tsx');
  expect(effects).toContain("key: 'duration', label: 'Duração', widthRems: 6");
  expect(effects).toContain('visibleItemColumns(COLUMNS, width, rootFont, actionWidth, 10)');
  expect(effects).toContain('data-tidy-column-key={column.key}');
  expect(effects).toContain("duration ?? '—'");
  expect(effects).toContain('Duração declarada: {duration}');
  expect(effects).toContain('!activeRef.current');
  const activities = source('./sheets/item/ItemActivitiesTab.tsx');
  expect(activities).toContain('valid && panelActive ? renderActivityControls?.(entry)');
  expect(activities).toContain('mounted.current && activeRef.current && currentEntry(entry)');
});


it('renders projected weapon, equipment and spell details in Quadrone form groups', () => {
  const details = source('./sheets/item/ItemSubtypeDetails.tsx');
  for (const part of ['ITEM_DETAIL_GROUPS', "label: 'Alcance'", "label: 'Dano'", "label: 'Versátil'", "label: 'Armadura'", "label: 'Conjuração'", 'form-group split-group', 'form-fields', '<fieldset', '<legend>']) {
    expect(details).toContain(part);
  }
  expect(details).toContain("raw === undefined || raw === '' ? '—'");
  expect(details).toContain('(importado)');
  expect(details).toContain('Dados adicionais');
  expect(details).not.toContain('rgba(0, 0, 0, 0.22)');
});

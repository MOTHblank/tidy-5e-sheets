/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Quadrone vitals and table structure', () => {
  it('preserves upstream meter, portrait and death-save selectors', () => {
    const header = source('./TidyHeader.tsx');
    for (const part of ['actor-vitals-container', 'hp-overlay-bar', 'death-save-roller', 'hit-die view-only', 'meter progress hit-points']) {
      expect(header).toContain(part);
    }
    expect(header).toContain('aria-pressed={filled}');
    expect(header).toContain("openHpOverlay('max')");
  });

  it('shares column sizing classes across inventory headers and rows', () => {
    const inventory = source('./tabs/InventoryTab.tsx');
    expect(inventory).toContain('tidy-tab inventory active');
    const table = source('./components/TidyItemTable.tsx');
    expect(inventory).toContain("key: 'quantity', label: 'Qtd', widthRems: 5");
    expect(inventory).toContain("key: 'weight', label: 'Peso (lb)', widthRems: 5");
    expect(inventory).toContain('columns={visible}');
    expect(table).toContain('data-tidy-column-key={column.key}');
    expect(table).toContain('aria-expanded={open}');
  });

  it('uses actual table cells for spells and preserves the standalone footer', () => {
    const spellbook = source('./tabs/SpellbookTab.tsx');
    expect(spellbook).toContain('tidy-tab spellbook active');
    expect(spellbook).toContain('<SpellTables');
    expect(source('./components/TidyItemTable.tsx')).toContain('tidy-table-cell primary item-label');
    const bridge = source('../css/foundry-bridge.css');
    expect(bridge).toContain('inventory-footer.footer-pinned .currency-container');
  });
});

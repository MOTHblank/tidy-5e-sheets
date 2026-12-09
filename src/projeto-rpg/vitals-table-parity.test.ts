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
    expect(inventory).toContain('header-cell-actions inventory-controls-column');
    expect(inventory).toContain('tidy-table-actions inventory-controls-column');
    expect(inventory).toContain('inventory-value-column');
    expect(inventory).toContain('aria-expanded={isOpen}');
  });

  it('uses actual table cells for spells and preserves the standalone footer', () => {
    const spellbook = source('./tabs/SpellbookTab.tsx');
    expect(spellbook).toContain('tidy-tab spellbook active');
    expect(spellbook).toContain('tidy-table-cell primary item-label');
    const bridge = source('../css/foundry-bridge.css');
    expect(bridge).toContain('--tidy-table-column-width: 5.75rem');
    expect(bridge).toContain('inventory-footer.footer-pinned .currency-container');
  });
});

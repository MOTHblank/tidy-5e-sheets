/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
describe('native Quadrone layout cascade', () => {
  it('keeps flex utilities less specific than native components', () => {
    const css = source('../css/foundry-bridge.css');
    expect(css).toContain('.tidy5e-sheet :where(.flexrow)');
    expect(css).toContain('.tidy5e-sheet :where(.flexcol)');
  });
  it('keeps concentration below initiative without an overlapping roll target', () => {
    const css = source('../css/foundry-bridge.css');
    expect(css).toContain('.ability.initiative .concentration {\n  position: static;');
    expect(source('./TidyHeader.tsx')).toContain('className="concentration aux-config"');
  });
  it('retains filter, sort and cast controls in the native button-group presentation', () => {
    const spellbook = source('./tabs/SpellbookTab.tsx');
    expect(spellbook).toContain('button-group flexrow spellbook-filters');
    expect(spellbook).toContain("setFilter('ritual')");
    expect(spellbook).toContain("setFilter('concentration')");
    expect(source('./components/TidyItemTable.tsx')).toContain("controls.setSort(value => value === 'name' ? 'original' : 'name')");
    expect(spellbook).toContain('setSelectedSpellId(spellId)');
  });
});

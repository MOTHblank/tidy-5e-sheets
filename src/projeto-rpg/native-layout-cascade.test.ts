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
    expect(source('./TidyHeader.tsx')).toContain('className="concentration flexcol aux-config"');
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

describe('upstream character header structure', () => {
  const header = source('./TidyHeader.tsx');
  it('inherits the sheet theme and retains the native copy-name control', () => {
    expect(header).toContain('className="sheet-header flexcol"');
    expect(header).toContain('className="cursor highlight-on-hover"');
    expect(header).toContain('navigator.clipboard.writeText(character.name)');
  });
  it('keeps responsive subtitle dividers as siblings of their entries', () => {
    expect(header).toMatch(/className="sense main-sense hide-under-600">[\s\S]*?<\/span>\s*<div className="divider-dot hide-under-600" \/>/);
    expect(header).toMatch(/className="class">[\s\S]*?<\/span>\s*\{i < ctx.classes.length - 1 && <div className="divider-dot" \/>\}/);
    expect(header).toContain('className="alignment hide-under-700"');
    expect(header).not.toContain('ctx.backgroundName');
  });
  it('selects stacked inspiration styling when a held die is present', () => {
    expect(header).toContain("hasHeldInspiration ? 'stacked' : 'single'");
    expect(header.match(/hasHeldInspiration \? 'stacked' : 'single'/g)).toHaveLength(2);
  });
  it('leaves title and name-row alignment to the native header CSS', () => {
    const css = source('../css/foundry-bridge.css');
    expect(css).not.toContain('.sheet-header h1.actor-name > span');
    expect(css).not.toContain('.sheet-header .actor-details-name-row {');
  });
});

describe('native character tab strip and vitals', () => {
  const header = source('./TidyHeader.tsx');
  it('shares one tab strip for built-in and extension tabs with native styling', () => {
    expect(header).toContain('...customTabs]');
    expect(header).toContain('data-tab-id={tab.id}');
    expect(header).toContain("'first-tab'");
    expect(header).toContain("'no-border-on-last-tab'");
    expect(header).toContain("'icon-start'");
    expect(header).toContain('tab-icon');
  });
  it('uses roving focus and wraparound arrow-key navigation', () => {
    expect(header).toContain('tabIndex={active ? 0 : -1}');
    expect(header).toContain("e.key === 'ArrowRight' || e.key === 'ArrowDown'");
    expect(header).toContain("e.key === 'ArrowLeft' || e.key === 'ArrowUp'");
    expect(header).toContain('(index + delta + tabs.length) % tabs.length');
    expect(header).toContain("if (selectedTab !== activeTab) onSelectTab(selectedTab)");
    expect(header).toContain('if (!nextTab) return');
  });
  it('retains host permission checks and native bounded death save adjustments', () => {
    expect(header).toContain('if (canEdit && ctx.isGm) void actions.resetDeathSaves()');
    expect(header).toContain('Math.max(0, character.deathSaves.failures - 1)');
    expect(header).toContain('Math.min(3, character.deathSaves.failures + 1)');
    expect(header).toContain('Math.max(0, character.deathSaves.successes - 1)');
    expect(header).toContain('Math.min(3, character.deathSaves.successes + 1)');
    expect(header).toContain('exhaustionBarFocused && canEdit && ctx.api.config.showExhaustionBar');
    expect(header).toContain('aria-pressed={i === ctx.exhaustion}');
  });
});

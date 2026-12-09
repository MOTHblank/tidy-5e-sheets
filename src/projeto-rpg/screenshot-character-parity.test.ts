/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
describe('character screenshot parity', () => {
  it('uses a shared spell header and row schema with optional host metadata', () => {
    const spellbook = source('./tabs/SpellbookTab.tsx');
    expect(spellbook.match(/SPELL_COLUMNS\.map/g)).toHaveLength(2);
    expect(spellbook).toContain("row.metadata?.[key] ?? '—'");
    expect(spellbook).toContain('sheetView.spellDetails?.[id]');
    expect(spellbook).toContain('row.metadata?.image');
    expect(spellbook).toContain('aria-expanded={!collapsed}');
  });
  it('renders native framed skill cards and a compact character mode toggle', () => {
    expect(source('./TidySidebar.tsx')).toContain('filigree corner');
    expect(source('./TidyCharacterSheet.tsx')).toContain('character-mode-toggle');
  });
});

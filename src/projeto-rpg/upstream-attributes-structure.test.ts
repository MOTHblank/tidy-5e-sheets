/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
describe('Upstream Attributes structure', () => {
  it('uses the original Attributes columns and shared cards with the correct filigree setting', () => {
    const attrs = source('./tabs/AttributesTab.tsx');
    expect(attrs).toContain('className="columns"');
    expect(attrs).toContain('<CharacterSkillsCards ctx={ctx} showFiligree />');
    expect(attrs).toContain('saving-throws-ability-column unlist use-ability-list');
    expect(attrs).toContain('className="character-traits"');
    expect(source('./TidySidebar.tsx')).toContain('<CharacterSkillsCards ctx={ctx} />');
    expect(source('./components/FiligreeCard.tsx').match(/<svg\b/g)).toHaveLength(8);
  });
});

/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = (path: string): string =>
  readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Quadrone visual compatibility', () => {
  it.each([
    ['TidyNpcSheet', 'actor-tabs'],
    ['TidyGroupSheet', 'actor-tabs'],
    ['TidyEncounterSheet', 'actor-tabs'],
    ['TidyFactionSheet', 'actor-tabs'],
    ['TidyVehicleSheet', 'actor-tabs'],
    ['TidyItemSheet', 'item-tabs'],
    ['TidyContainerSheet', 'item-tabs'],
  ])('%s uses upstream %s selectors for all tabs, including extensions', (name, kind) => {
    const nav = source('./sheets/' + name + '.tsx').match(
      /<nav className="tidy-tabs [^"]+" role="tablist"[\s\S]*?<\/nav>/,
    )?.[0];
    expect(nav).toBeDefined();
    expect(nav).toContain('tidy-tabs ' + kind);
    const buttons = nav?.match(/<button\b[\s\S]*?<\/button>/g) ?? [];
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) expect(button).toContain('tab-option item');
  });

  it('supplies Foundry font sizes referenced by the standalone Quadrone styles', () => {
    const css = source('../css/foundry-bridge.css');
    for (const size of [10, 12, 15, 16, 20, 24, 32]) {
      expect(css).toContain('--font-size-' + size + ':');
    }
  });
});

/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Quadrone actions, features and NPC parity', () => {
  it('uses aligned attack columns and native expansion control', () => {
    const actions = source('./tabs/ActionsTab.tsx');
    for (const column of ['attack-bonus-column', 'attack-damage-column', 'attack-reach-column', 'attack-controls-column']) {
      expect(actions.split(column).length - 1).toBe(2);
    }
    expect(actions).toContain('aria-expanded={attacksOpen}');
    expect(actions).toContain('tidy-tab actions active');
  });

  it('uses separate expandable feature rows and summaries', () => {
    const features = source('./tabs/FeaturesTab.tsx');
    expect(features).toContain('tidy-table-row-container');
    expect(features).toContain('inline-content-view feature-description');
    expect(features).toContain('aria-expanded={isOpen}');
  });

  it('uses NPC challenge rating and responsive badge selectors', () => {
    const npc = source('./sheets/TidyNpcSheet.tsx');
    expect(npc).toContain('level-container challenge-rating');
    expect(npc).toContain('useCharacterAbilityLayout(headerRef, ABILITIES.length, creature !== null)');
    expect(npc).toContain('skill-list unlist use-ability-list');
  });
});

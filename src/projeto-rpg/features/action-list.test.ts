import { describe, expect, it } from 'vitest';
import type { InventoryLine } from '../host-api';
import type { SpellbookRow } from '../spellbook';
import { actionInventory, actionSpellSections, spellActivation } from './action-list';

describe('native action list projection', () => {
  const line = (instanceId: string, extra: Partial<InventoryLine> = {}): InventoryLine => ({
    instanceId, name: instanceId, kind: 'magic_item', quantity: 1, equipped: false, attuned: false, requiresAttunement: false, ...extra,
  });
  it('respects the consumables setting only with known definition or scroll metadata', () => {
    const lines = [line('potion', { use: {} }), line('wand', { charges: {} }), line('scroll', { scroll: { spell: 'light' } }), line('unknown', { use: {} }), line('passive')];
    const details = { potion: { definition: { consumable: true } }, wand: { definition: { consumable: false } } };
    expect(actionInventory(lines, details, true).map(i => i.instanceId)).toEqual(['potion', 'wand', 'scroll', 'unknown']);
    expect(actionInventory(lines, details, false).map(i => i.instanceId)).toEqual(['wand', 'unknown']);
    expect(actionInventory(lines, undefined, false).map(i => i.instanceId)).toEqual(['potion', 'wand', 'unknown']);
  });
  it('includes summon-only items without inventing use metadata', () => {
    const summon = line('summon', { summon: {} });
    expect(actionInventory([summon], undefined, true)).toEqual([summon]);
    expect(actionInventory([summon], { summon: { definition: { consumable: true } } }, false)).toEqual([]);
  });
  it('recognizes native activation labels, not duration or mixed casting times', () => {
    expect(spellActivation('Action')).toBe('action');
    expect(spellActivation('Bonus Action, which you take immediately after hitting a target')).toBe('bonus');
    expect(spellActivation('Reaction, which you take when you are hit')).toBe('reaction');
    expect(spellActivation('Action (Overgrowth) or 8 hours (Enrichment)')).toBe('other');
    expect(spellActivation('1 minute')).toBe('other');
    expect(spellActivation(undefined)).toBe('other');
  });
  it('groups live spells by activation while preserving source identity and custom sections', () => {
    const row = (id: string, level: number | undefined, castable = true): SpellbookRow => ({
      id, name: id, level, castable, ritual: false, concentration: false, prepared: undefined,
    });
    const sections = [
      { key: 'spell:class:a', title: 'Class A', rows: [row('light', 0), row('shield', 1), row('unprepared', 2, false), row('unknown', undefined)] },
      { key: 'spell:class:b', title: 'Class B', rows: [row('shield', 1)] },
      { key: 'custom:spell:utility', title: 'Utility', rows: [row('misty', 2)] },
    ];
    const presentation = { light: { castingTime: 'Action' }, shield: { castingTime: 'Reaction' }, misty: { castingTime: 'Bonus Action' } };
    const options = { limitToCantrips: false, hasCastableList: true, search: '' };
    const result = actionSpellSections(sections, presentation, options);
    expect(result.map(s => s.key)).toEqual(['spell:activation:action', 'spell:activation:reaction', 'spell:activation:other', 'custom:spell:utility']);
    expect(result[1]?.rows.map(r => r.sourceKey)).toEqual(['spell:class:a', 'spell:class:b']);
    expect(actionSpellSections(sections, presentation, {...options, limitToCantrips: true}).flatMap(s => s.rows.map(r => r.id))).toEqual(['light', 'unknown']);
    expect(actionSpellSections(sections, presentation, {...options, search: 'Class B'}).flatMap(s => s.rows.map(r => r.sourceKey))).toEqual(['spell:class:b']);
    expect(actionSpellSections(sections, presentation, {...options, hasCastableList: false}).flatMap(s => s.rows.map(r => r.id))).toContain('unprepared');
  });
});

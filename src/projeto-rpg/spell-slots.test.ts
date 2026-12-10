import { describe, expect, it } from 'vitest';
import { spellSlotPools, assignSpellSlotHeaders, spellSlotIntent } from './spell-slots';
import type { SpellbookSection } from './spellbook';

const casting = { slots: [4, 0, 2], pactSlots: { level: 3, count: 2 } };
const spent = { byLevel: { '1': 2, '3': 9 }, pact: 1, created: { '2': 1 } };
const section = (classId: string, level: number): SpellbookSection => ({
  key: 'spell:class:' + classId + ':' + level, title: classId,
  rows: [{ id: 'spell', name: 'Spell', level, ritual: false, concentration: false, castable: true, prepared: undefined }],
});

describe('host-authoritative spell slot headers', () => {
  it('mirrors regular, created and pact pools without merging them, and clamps over-spending', () => {
    expect(spellSlotPools(casting, spent).map(({ key, total, available, created }) => ({ key, total, available, created }))).toEqual([
      { key: 'level:1', total: 4, available: 2, created: 0 },
      { key: 'level:2', total: 1, available: 1, created: 1 },
      { key: 'level:3', total: 2, available: 0, created: 0 },
      { key: 'pact', total: 2, available: 1, created: 0 },
    ]);
    expect(spellSlotPools({ slots: [] }, { byLevel: {}, pact: 0 })).toEqual([]);
    expect(spellSlotPools(casting, undefined)).toEqual([]);
  });
  it('keeps every pool reachable once, including multiclass ambiguity, filtering, and name sorting', () => {
    const pools = spellSlotPools(casting, spent);
    const headers = assignSpellSlotHeaders(pools, [section('wizard', 1), section('cleric', 1), section('wizard', 3)]);
    expect(headers.map(h => [h.pool.key, h.sectionKey])).toEqual([
      ['level:1', undefined], ['level:2', undefined], ['level:3', 'spell:class:wizard:3'], ['pact', undefined],
    ]);
    expect(assignSpellSlotHeaders(pools, []).every(h => h.sectionKey === undefined)).toBe(true);
    expect(assignSpellSlotHeaders(pools, [{...section('wizard', 1), key: 'spell:class:wizard'}]).every(h => h.sectionKey === undefined)).toBe(true);
  });
  it('sends only supported deltas and obeys permissions and pool bounds', () => {
    const pools = spellSlotPools(casting, spent);
    const normal = pools[0]!;
    const empty = pools[2]!;
    const full = pools[1]!;
    const pact = pools[3]!;
    expect(spellSlotIntent('pc', normal, 'spend', true)).toEqual({ kind: 'spell_slot.spend', data: { characterId: 'pc', slot: { level: 1 } } });
    expect(spellSlotIntent('pc', pact, 'restore', true)).toEqual({ kind: 'spell_slot.restore', data: { characterId: 'pc', slot: 'pact' } });
    expect(spellSlotIntent('pc', normal, 'spend', false)).toBeUndefined();
    expect(spellSlotIntent('pc', empty, 'spend', true)).toBeUndefined();
    expect(spellSlotIntent('pc', full, 'restore', true)).toBeUndefined();
  });
});

it('keeps shared slot trackers reachable when their assigned section is hidden', () => {
  const pools = spellSlotPools(casting, spent);
  const sections = [section('wizard', 1), section('cleric', 1), section('wizard', 3)];
  const headers = assignSpellSlotHeaders(pools, sections, ['spell:class:cleric:1', 'spell:class:wizard:3']);
  expect(headers.map(header => [header.pool.key, header.sectionKey])).toEqual([
    ['level:1', 'spell:class:wizard:1'], ['level:2', undefined], ['level:3', undefined], ['pact', undefined],
  ]);
});

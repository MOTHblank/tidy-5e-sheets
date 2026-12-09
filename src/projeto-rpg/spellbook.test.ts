import { describe, expect, it } from 'vitest';
import { spellbookSections } from './spellbook';
import type { ProjetoRpgDerivedSheet } from './host-api';

const stat = { total: 0, parts: [] };
const casting: ProjetoRpgDerivedSheet['spellcasting'] = {
  classes: [{ classId: 'wizard', ability: 'int', saveDc: stat, attack: stat, preparedSpells: 2,
    cantrips: ['light'], spells: ['shield', 'alarm', 'shield'] }],
  granted: [{ spellId: 'shield', source: { name: 'Feat' } }],
  concentration: ['light'], slots: [],
  castable: [{ spellId: 'alarm', level: 1, ritual: true, concentration: false },
    { spellId: 'shield', level: 1, ritual: false, concentration: false },
    { spellId: 'other', level: 2, ritual: false, concentration: false }],
};
const names = { wizard: 'Wizard', light: 'Light', alarm: 'Alarm', shield: 'Shield', other: 'Other' };

describe('host-derived spellbook sections', () => {
  it('keeps class and granted sources, deduplicates each section and includes other castable spells', () => {
    const sections = spellbookSections(casting, names, '', 'all', 'level');
    expect(sections.map(s => s.rows.map(r => r.id))).toEqual([['light', 'alarm', 'shield'], ['shield'], ['other']]);
    expect(sections[0]?.rows[0]?.castable).toBe(false);
  });
  it('filters by ritual, concentration and source without inventing casting data', () => {
    expect(spellbookSections(casting, names, '', 'ritual', 'name').flatMap(s => s.rows.map(r => r.id))).toEqual(['alarm']);
    expect(spellbookSections(casting, names, '', 'concentration', 'name').flatMap(s => s.rows.map(r => r.id))).toEqual(['light']);
    expect(spellbookSections(casting, names, 'feat', 'all', 'name').map(s => s.key)).toEqual(['grant:Feat']);
  });
  it('supports older hosts without castable metadata', () => {
    const { castable: _castable, ...legacy } = casting;
    const rows = spellbookSections(legacy, names, '', 'all', 'name').flatMap(s => s.rows);
    expect(rows.find(r => r.id === 'alarm')?.level).toBeUndefined();
    expect(rows.every(r => !r.castable)).toBe(true);
  });
});


it('uses host preparation status and known metadata independently of castability', () => {
  const configured = { ...casting, classes: casting.classes.map(sc => ({ ...sc, preparedSpellIds: ['shield'] })), castable: (casting.castable ?? []).filter(s => s.spellId !== 'alarm') };
  const details = { alarm: { level: 1, ritual: true } };
  const rows = spellbookSections(configured, names, '', 'unprepared', 'level', details).flatMap(s => s.rows);
  expect(rows).toMatchObject([{ id: 'alarm', level: 1, ritual: true, castable: false, prepared: false }]);
  expect(spellbookSections(configured, names, '', 'prepared', 'level').flatMap(s => s.rows.map(r => r.id))).toEqual(['shield']);
  expect(spellbookSections(casting, names, '', 'unprepared', 'level')).toEqual([]);
});

import { describe, expect, it } from 'vitest';
import { advancementSections, changeAdvancement } from './advancement-management';
import type { TidyItemAdvancement } from '../../host-api';

const first: TidyItemAdvancement = { id: 'a', title: 'First', type: 'feature', level: 2 };
const second: TidyItemAdvancement = { id: 'b', title: 'Second', type: 'choice', level: 2 };
const any: TidyItemAdvancement = { id: 'c', title: 'Any', type: 'effect', level: 0 };
describe('native advancement sections', () => {
  it('groups by level and retains host order and invalid rows', () => {
    const unknown = { ...first, id: 'd', level: 99 };
    const input = [second, any, first, unknown];
    expect(advancementSections(input).map(section => [section.key, section.rows.map(row => row.id)])).toEqual([
      ['unconfigured', ['d']], ['0', ['c']], ['2', ['b', 'a']],
    ]);
    expect(input.map(row => row.id)).toEqual(['b', 'c', 'a', 'd']);
    expect(advancementSections([])).toEqual([]);
  });
  it('guards deletion and duplication and preserves imported metadata', () => {
    const entry = { ...first, extra: { flag: true } };
    expect(changeAdvancement([entry, second], entry, 'duplicate', true, 'e')).toEqual([entry, second, { ...entry, id: 'e', title: 'First (cópia)' }]);
    expect(changeAdvancement([first, second], first, 'delete', true)).toEqual([second]);
    expect(changeAdvancement([first, second], first, 'delete', false)).toBeUndefined();
    expect(changeAdvancement([first, second], first, 'duplicate', true, 'b')).toBeUndefined();
    expect(changeAdvancement([{ ...first, level: 3 }, second], first, 'delete', true)).toBeUndefined();
    expect(changeAdvancement([second], first, 'delete', true)).toBeUndefined();
  });
});

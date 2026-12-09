import { describe, expect, it } from 'vitest';
import { activityDraft, advancementDraft, parseActivity, parseAdvancement, replaceEntry } from './definition-editing';

describe('item definition editing', () => {
  it('requires activity name and type and omits cleared optional fields', () => {
    expect(parseActivity('id', activityDraft())).toBeUndefined();
    expect(parseActivity('id', { ...activityDraft(), name: ' Strike ', type: 'attack', damage: ' 1d8 ' }))
      .toEqual({ id: 'id', name: 'Strike', type: 'attack', damage: '1d8' });
  });
  it('validates advancement levels without silently coercing empty fields', () => {
    const draft = { ...advancementDraft(), title: 'Feature', type: 'grant' };
    for (const level of ['', ' ', '-1', '21', '1.5', 'no']) expect(parseAdvancement('id', { ...draft, level })).toBeUndefined();
    expect(parseAdvancement('id', { ...draft, level: '0' })).toEqual({ id: 'id', title: 'Feature', type: 'grant', level: 0 });
  });
  it('preserves other entries and refuses to overwrite changed or removed entries', () => {
    const original = { id: 'a', name: 'First' }, other = { id: 'b', name: 'Other' }, next = { ...original, name: 'Updated' };
    expect(replaceEntry([original, other], original, next)).toEqual([next, other]);
    expect(replaceEntry([next, other], original, next)).toBeUndefined();
    expect(replaceEntry([other], original, next)).toBeUndefined();
    expect(replaceEntry([original], undefined, next)).toBeUndefined();
    expect(replaceEntry([other], undefined, next)).toEqual([other, next]);
  });
});

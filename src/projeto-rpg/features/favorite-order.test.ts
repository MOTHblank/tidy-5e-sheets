import { describe, expect, it } from 'vitest';
import { favoriteDropPosition, moveFavorite, FAVORITE_SORT_MIME } from './favorite-order';
import { TIDY_DRAG_MIME } from './drag-and-drop';

describe('scoped favorite ordering', () => {
  it('moves relative to an exact target without deleting stale identities', () => {
    const original = new Set(['item:a', 'missing', 'skill:b', 'slot:c']);
    expect([...moveFavorite(original, 'slot:c', 'item:a', 'before')]).toEqual(['slot:c', 'item:a', 'missing', 'skill:b']);
    expect([...moveFavorite(original, 'item:a', 'skill:b', 'after')]).toEqual(['missing', 'skill:b', 'item:a', 'slot:c']);
    expect([...original]).toEqual(['item:a', 'missing', 'skill:b', 'slot:c']);
  });
  it('rejects missing identities, self moves and no-op ordering', () => {
    const original = new Set(['a', 'b']);
    expect(moveFavorite(original, 'x', 'b', 'before')).toBe(original);
    expect(moveFavorite(original, 'a', 'x', 'after')).toBe(original);
    expect(moveFavorite(original, 'a', 'a', 'after')).toBe(original);
    expect(moveFavorite(original, 'a', 'b', 'before')).toBe(original);
    expect(moveFavorite(original, 'b', 'a', 'after')).toBe(original);
  });
  it('uses the hovered half and a distinct drag type', () => {
    expect(favoriteDropPosition(10, 0, 40)).toBe('before');
    expect(favoriteDropPosition(20, 0, 40)).toBe('after');
    expect(FAVORITE_SORT_MIME).not.toBe(TIDY_DRAG_MIME);
  });
});

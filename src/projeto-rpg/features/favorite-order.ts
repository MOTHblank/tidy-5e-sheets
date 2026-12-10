/** Separate local preference drags from item transfers and section drags. */
export const FAVORITE_SORT_MIME = 'application/x-tidy5e-favorite-sort';

export function favoriteDropPosition(y: number, top: number, height: number): 'before' | 'after' {
  return y < top + height / 2 ? 'before' : 'after';
}

/** Keep every persisted identity, including temporarily unavailable favorites.
 * Never add a missing ID or remove another entry during a reorder. */
export function moveFavorite(current: ReadonlySet<string>, id: string, targetId: string, position: 'before' | 'after'): ReadonlySet<string> {
  if (id === targetId || !current.has(id) || !current.has(targetId)) return current;
  const original = [...current];
  const next = original.filter(entry => entry !== id);
  const target = next.indexOf(targetId);
  next.splice(target + (position === 'after' ? 1 : 0), 0, id);
  return next.every((entry, index) => entry === original[index]) ? current : new Set(next);
}

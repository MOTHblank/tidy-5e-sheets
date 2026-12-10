import type { TidyItemActivity, TidyItemEffect } from '../../host-api';
import { activityRiderReferenced } from './effect-dependencies';
import { hasForwardReferences } from './activity-forward-links';

/** Do not mutate stale entries or change a read-only item definition.
 * Duplicate the full entry, preserving any host-provided metadata. */
export function changeActivity(entries: readonly TidyItemActivity[], expected: TidyItemActivity, operation: 'duplicate' | 'delete', unlocked: boolean, newId?: string, effects: readonly TidyItemEffect[] = []): TidyItemActivity[] | undefined {
  if (!unlocked || expected.type === 'order') return undefined;
  const current = entries.find(entry => entry.id === expected.id);
  if (!current || JSON.stringify(current) !== JSON.stringify(expected)) return undefined;
  if (operation === 'delete') return (hasForwardReferences(entries, current.id) || activityRiderReferenced(effects, current.id)) ? undefined : entries.filter(entry => entry.id !== current.id);
  if (!newId || entries.some(entry => entry.id === newId)) return undefined;
  return [...entries, { ...structuredClone(current), id: newId, name: current.name + ' (cópia)' }];
}

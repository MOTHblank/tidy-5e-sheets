import type { TidyItemActivity, TidyItemEffect } from '../../host-api';
/** Apply one definition to the latest host snapshot, never an editor-owned array. */
export declare function saveActivity(entries: readonly TidyItemActivity[], expected: TidyItemActivity | undefined, next: TidyItemActivity, unlocked: boolean, effects?: readonly TidyItemEffect[]): TidyItemActivity[] | undefined;
/** Do not mutate stale entries or change a read-only item definition.
 * Duplicate the full entry, preserving any host-provided metadata. */
export declare function changeActivity(entries: readonly TidyItemActivity[], expected: TidyItemActivity, operation: 'duplicate' | 'delete', unlocked: boolean, newId?: string, effects?: readonly TidyItemEffect[]): TidyItemActivity[] | undefined;

import type { TidyItemActivity } from '../../host-api';
type Link = Pick<TidyItemActivity, 'id' | 'type' | 'forwardTargetId'>;
/** Same-item links only. Forward chains and system-managed orders are
 * deliberately excluded; a duplicate ID cannot identify a unique target. */
export declare function forwardCandidates(entries: readonly TidyItemActivity[], sourceId?: string): TidyItemActivity[];
export declare function resolveForwardTarget(entries: readonly TidyItemActivity[], source: Link): TidyItemActivity | undefined;
/** Preserve all unrelated host data; empty is an explicitly unlinked definition. */
export declare function withForwardTarget(entries: readonly TidyItemActivity[], entry: TidyItemActivity, targetId: string): TidyItemActivity | undefined;
export declare function hasForwardReferences(entries: readonly TidyItemActivity[], targetId: string): boolean;
export {};

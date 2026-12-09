import type { SpellSlotPool } from '../spell-slots';
/** Port of SpellSlotTracker.svelte at upstream f4e01c7.
 * The standalone host supports one-slot deltas, not arbitrary value edits.
 * Free Font Awesome circle icons replace the upstream Pro hexagon icons. */
export declare function SpellSlotTracker({ pool, canEdit, busy, onChange }: {
    pool: SpellSlotPool;
    canEdit: boolean;
    busy: boolean;
    onChange: (change: 'spend' | 'restore') => void;
}): import("react").JSX.Element;

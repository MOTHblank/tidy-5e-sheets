import type { CreatureData, SessionToken } from '../host-api';
export declare const LEGENDARY_ACTIONS_ID = "legendary_actions";
export declare const LEGENDARY_RESISTANCE_ID = "legendary_resistance";
type Uses = NonNullable<SessionToken['uses']>;
export type LegendaryPool = {
    id: string;
    label: string;
    icon: string;
    max: number;
    spent?: number;
    remaining?: number;
};
export declare function legendaryPools(creature: CreatureData, uses?: Uses): LegendaryPool[];
export declare function hasLairResources(creature: CreatureData): boolean;
/** Legendaries.svelte, modern-rules inside-lair switch. No fake lair
 * initiative, custom maximum, or independent per-action counter. */
export declare function NpcLegendaries({ creature, uses, canEdit, canSetLair, pending, onChange, onLair, showFiligree }: {
    creature: CreatureData;
    uses?: Uses;
    canEdit: boolean;
    canSetLair: boolean;
    pending: boolean;
    showFiligree?: boolean;
    onChange: (id: string, change: 'spend' | 'restore') => void;
    onLair: (inside: boolean) => void;
}): import("react").JSX.Element;
export {};

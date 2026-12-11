import { type ReactNode } from 'react';
import type { CreatureData, MonsterSpellEntry, MonsterUseLimit, SessionToken } from '../host-api';
type Uses = NonNullable<SessionToken['uses']>;
type Change = 'spend' | 'restore';
type Cast = (spellId: string, actionId?: string, extraSpellIds?: readonly string[]) => void;
export interface NpcCombatActionRequest {
    actionId: string;
    pending: boolean;
    legendaryExhausted: boolean;
    execute: (action: () => Promise<string | null>) => void;
}
export interface NpcCombatActions {
    actionIds: readonly string[];
    render: (request: NpcCombatActionRequest) => ReactNode;
}
interface ResourceProps {
    uses?: Uses;
    canEdit: boolean;
    pending: boolean;
    onChange: (id: string, change: Change) => void;
}
export declare function npcUseInfo(limit: MonsterUseLimit, id: string, uses?: Uses): {
    max: number;
    spent: number | undefined;
    available: number | undefined;
    text: string;
};
type SpellRow = {
    key: string;
    name: string;
    entries: readonly MonsterSpellEntry[];
    level: number;
    multi: boolean;
};
export declare function npcSpellRows(spells: readonly MonsterSpellEntry[]): SpellRow[];
/** NpcStatblockTab.svelte + StatblockTables.svelte. Catalog rows are not
 * embedded documents: no add/delete/drag actions or fictional item activities. */
export declare function NpcStatblockContents({ creature, spells, sheetId, resources, onCast, canSetLair, onLair, combatActions, execute }: {
    creature: CreatureData;
    spells: readonly MonsterSpellEntry[];
    sheetId: string;
    resources: ResourceProps;
    onCast: Cast;
    canSetLair: boolean;
    onLair: (inside: boolean) => void;
    combatActions?: NpcCombatActions;
    execute: NpcCombatActionRequest['execute'];
}): import("react").JSX.Element;
export declare function NpcSpellbookContents({ spells, sheetId, resources, onCast }: {
    spells: readonly MonsterSpellEntry[];
    sheetId: string;
    resources: ResourceProps;
    onCast: Cast;
}): import("react").JSX.Element;
export {};

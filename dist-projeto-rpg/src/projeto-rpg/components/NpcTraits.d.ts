import type { CreatureData, NpcDefenseTraits } from '../host-api';
import { type TraitPill } from './ActorTraitListEntry';
export interface NpcEffectiveDefenses extends NpcDefenseTraits {
    baseAc: number;
    ac: number;
    resistances: readonly string[];
    immunities: readonly string[];
    conditionImmunities: readonly string[];
    vulnerabilities: readonly string[];
    reminders: readonly string[];
}
export declare function npcCreatureTypeLabel(creature: Pick<CreatureData, 'type' | 'tags' | 'swarmOf'>): string;
export declare function npcMovementPills(speed: CreatureData['speed']): TraitPill[];
/** NpcTraitCreatureType.svelte, read-only because the host uses catalog blocks.
 * Keep a visible row for standalone statblocks, with no fake gear action. */
export declare function NpcTraitCreatureType({ creature }: {
    creature: CreatureData;
}): import("react").JSX.Element;
/** NpcTraits.svelte order and native trait classes. Base senses and movement
 * describe the published block; only the authorized host response supplies
 * effective token defenses. Never derive combat effects in the renderer. */
export declare function NpcTraits({ creature, base, effective, status }: {
    creature: CreatureData;
    base?: NpcDefenseTraits;
    effective?: NpcEffectiveDefenses;
    status?: 'loading' | 'unavailable';
}): import("react").JSX.Element;

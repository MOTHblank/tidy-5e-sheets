import type { Ability, Condition, DamageType, Sense, SessionCharacter, SessionState, Size, Skill, TableCondition, VisionProfile } from './host-api';
/**
 * Self-contained pt-BR labels, D&D 5e (2024) constants, and pure helper functions
 * mirroring `projeto_rpg`'s renderer helpers without coupling to external paths.
 */
export declare const ABILITIES: readonly Ability[];
export declare const SKILLS: readonly Skill[];
export declare const TABLE_CONDITIONS: readonly TableCondition[];
export declare const MAX_EXHAUSTION_LEVEL = 6;
export declare const ABILITY_LABEL: Record<Ability, {
    short: string;
    long: string;
}>;
export declare const SKILL_LABEL: Record<Skill, string>;
export declare const DAMAGE_LABEL: Record<DamageType, string>;
export declare const CONDITION_LABEL: Record<Condition, string>;
export declare const SENSE_LABEL: Record<Sense, string>;
export declare const SIZE_LABEL: Record<Size, string>;
export declare function isTableCondition(value: string): value is TableCondition;
export declare function humanizeId(id: string): string;
export declare function nameOf(id: string, names: Readonly<Record<string, string>>): string;
export declare function signed(value: number): string;
export declare function damageLabel(damageType: string): string;
export declare function conditionLabel(condition: string): string;
export declare function senseLabel(sense: string): string;
export declare function sizeLabel(size: string): string;
/** Current HP derived from max HP and accumulated damage (never negative). */
export declare function currentHitPoints(hpMax: number, hp: SessionCharacter['hp']): number;
/** Available hit dice per die size after subtracting spent dice. */
export declare function availableHitDice(hitDice: readonly {
    die: number;
    count: number;
}[], spent: Readonly<Partial<Record<string, number>>>): {
    die: number;
    count: number;
    available: number;
}[];
/** Formats a `VisionProfile` into pt-BR summary lines. */
export declare function formatVisionSummary(profile: VisionProfile | undefined): string[];
/** Active combatant options for condition duration pickers. */
export declare function combatantOptions(state: Pick<SessionState, 'combat' | 'tokens'>): {
    tokenId: string;
    name: string;
}[];

import type { TidyCharacterContext, TidySkillEntry, TidyAbilityEntry } from '../types';
/** Foundry opens a skill configuration app. This host owns progression and
 * GM adjustments in existing tabs; route there instead of duplicating them
 * (the progression editor can open its own portals). */
export declare function SkillConfiguration({ ctx, skill, ability, visible }: {
    ctx: TidyCharacterContext;
    skill?: TidySkillEntry;
    ability?: TidyAbilityEntry;
    visible?: boolean;
}): import("react").JSX.Element | null;

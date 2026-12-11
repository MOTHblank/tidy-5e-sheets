import type { Skill, TidyGroupMember, TidyGroupSkill } from '../host-api';
/** Hosts may opt members out, e.g. incidental NPCs. Never infer statistics. */
export declare function groupStatisticMembers(members: readonly TidyGroupMember[]): TidyGroupMember[];
export declare function knownNumber(value: number | undefined): number | undefined;
export declare function groupExtremes(values: readonly (number | undefined)[]): {
    high: number | undefined;
    low: number | undefined;
    known: number;
    total: number;
};
/** Legacy passive scores do not imply a check modifier or proficiency. */
export declare function groupSkillValue(member: TidyGroupMember, skill: Skill): TidyGroupSkill | undefined;
export declare function groupSkillVisible(entries: readonly (TidyGroupSkill | undefined)[], expanded: boolean): boolean;
export declare function groupProficiencyClass(proficient: boolean | undefined): string;

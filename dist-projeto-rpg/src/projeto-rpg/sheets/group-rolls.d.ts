import type { Ability, Skill, TidyGroupMember } from '../host-api';
export type GroupRollTarget = {
    kind: 'ability' | 'save';
    ability: Ability;
} | {
    kind: 'skill';
    skill: Skill;
};
export interface GroupRollRequest {
    groupId: string;
    expectedRevision: number;
    memberIds: readonly string[];
    target: GroupRollTarget;
    mode: 'normal' | 'advantage' | 'disadvantage';
    visibility: 'public' | 'gm';
}
/** Display eligibility only; the host validates the complete request and rolls. */
export declare function eligibleGroupRollMembers(members: readonly TidyGroupMember[], target: GroupRollTarget): TidyGroupMember[];

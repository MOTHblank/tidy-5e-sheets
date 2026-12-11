import type { Roller, Skill } from '../host-api';
/** Quadrone skill roll context menu: only the Host may resolve declared roll modes. */
export declare function characterSkillMenu(params: {
    skill: Skill;
    label: string;
    canRoll: boolean;
    roll: (skill: Skill) => void;
    rollWithMode: Roller['rollWithMode'];
    inspect: () => void;
    isFavorite: boolean;
    toggleFavorite: () => void;
}): import("./FloatingContextMenu").ContextMenuItem[];

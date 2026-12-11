import { type GroupRollTarget } from './group-rolls';
import type { TidyGroupMember } from '../host-api';
import type { TidyTheme } from '../types';
/** GroupAbilities.svelte and GroupSkills.svelte at f4e01c7. No simulated rolls. */
export declare function GroupStatisticsSidebar({ members, emphasizedId, theme, onRoll }: {
    members: readonly TidyGroupMember[];
    emphasizedId?: string;
    theme: TidyTheme;
    onRoll?: (target: GroupRollTarget) => void;
}): import("react").JSX.Element;

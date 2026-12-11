import type { TidyGroupMember } from '../host-api';
import type { TidyTheme } from '../types';
/** GroupAbilities.svelte and GroupSkills.svelte at f4e01c7. No simulated rolls. */
export declare function GroupStatisticsSidebar({ members, emphasizedId, theme }: {
    members: readonly TidyGroupMember[];
    emphasizedId?: string;
    theme: TidyTheme;
}): import("react").JSX.Element;

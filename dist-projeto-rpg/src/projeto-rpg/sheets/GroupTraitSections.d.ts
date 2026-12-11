import type { TidyGroupMember, TidyGroupTraitKind } from '../host-api';
import type { TidyTheme } from '../types';
/** Native GroupTraitPill and MembersTabSidebar structure at upstream f4e01c7. */
export declare function GroupTraitSections({ members, emphasizedId, theme, kinds }: {
    members: readonly TidyGroupMember[];
    emphasizedId?: string;
    theme: TidyTheme;
    kinds: readonly TidyGroupTraitKind[];
}): import("react").JSX.Element;

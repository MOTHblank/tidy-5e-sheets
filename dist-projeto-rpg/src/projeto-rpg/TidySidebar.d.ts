import type { TidyCharacterContext } from './types';
interface TidySidebarProps {
    ctx: TidyCharacterContext;
    expanded: boolean;
}
/** SkillsCard and ToolsCard use filigree on Attributes, but not in sidebar tabs. */
export declare function CharacterSkillsCards({ ctx, showFiligree }: {
    ctx: TidyCharacterContext;
    showFiligree?: boolean;
}): import("react").JSX.Element;
export declare function CharacterTraitPills({ ctx, includeIdentity }: {
    ctx: TidyCharacterContext;
    includeIdentity?: boolean;
}): import("react").JSX.Element;
export declare function TidySidebar({ ctx, expanded }: TidySidebarProps): import("react").JSX.Element;
export {};

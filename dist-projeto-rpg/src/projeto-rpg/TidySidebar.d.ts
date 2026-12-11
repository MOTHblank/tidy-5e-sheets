import type { TidyCharacterContext } from './types';
interface TidySidebarProps {
    ctx: TidyCharacterContext;
    expanded: boolean;
    onConfigureTraits?: () => void;
}
/** SkillsCard and ToolsCard use filigree on Attributes, but not in sidebar tabs. */
export declare function CharacterSkillsCards({ ctx, showFiligree, visible }: {
    ctx: TidyCharacterContext;
    showFiligree?: boolean;
    visible?: boolean;
}): import("react").JSX.Element;
export declare function CharacterTraitPills({ ctx, includeIdentity, visible, onConfigureTraits }: {
    ctx: TidyCharacterContext;
    includeIdentity?: boolean;
    visible?: boolean;
    onConfigureTraits?: () => void;
}): import("react").JSX.Element;
export declare function TidySidebar({ ctx, expanded, onConfigureTraits }: TidySidebarProps): import("react").JSX.Element;
export {};

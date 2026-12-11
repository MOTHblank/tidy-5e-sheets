import type { ProjetoRpgTabDefinition } from './ProjetoRpgTidyApi';
import type { TidyCharacterContext, TidyTabId } from './types';
interface TidyHeaderProps {
    ctx: TidyCharacterContext;
    basicTheme?: boolean;
    activeTab: TidyTabId;
    onSelectTab: (tab: TidyTabId) => void;
    extraTabs?: ReadonlySet<string>;
    onExtraTab?: (tab: TidyTabId) => void;
    customTabs?: readonly ProjetoRpgTabDefinition[];
    configuredTabs?: readonly ProjetoRpgTabDefinition[];
    sidebarExpanded: boolean;
    onToggleSidebar: () => void;
    onOpenScoreEditor: () => void;
}
export declare const CHARACTER_TABS: readonly {
    id: TidyTabId;
    label: string;
    icon: string;
}[];
export declare function TidyHeader({ ctx, basicTheme, activeTab, onSelectTab, extraTabs, onExtraTab, customTabs, configuredTabs, sidebarExpanded, onToggleSidebar, onOpenScoreEditor, }: TidyHeaderProps): import("react").JSX.Element;
export {};

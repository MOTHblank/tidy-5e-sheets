import type { ProjetoRpgTabDefinition } from './ProjetoRpgTidyApi';
import type { TidyCharacterContext, TidyTabId } from './types';
interface TidyHeaderProps {
    ctx: TidyCharacterContext;
    activeTab: TidyTabId;
    onSelectTab: (tab: TidyTabId) => void;
    customTabs?: readonly ProjetoRpgTabDefinition[];
    sidebarExpanded: boolean;
    onToggleSidebar: () => void;
    onOpenScoreEditor: () => void;
}
export declare function TidyHeader({ ctx, activeTab, onSelectTab, customTabs, sidebarExpanded, onToggleSidebar, onOpenScoreEditor, }: TidyHeaderProps): import("react").JSX.Element;
export {};

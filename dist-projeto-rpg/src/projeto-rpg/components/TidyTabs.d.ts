import type { ProjetoRpgTabDefinition } from '../ProjetoRpgTidyApi';
interface Props {
    tabs: readonly ProjetoRpgTabDefinition[];
    selectedTabId: string;
    extraTabs?: ReadonlySet<string>;
    onTabSelected: (id: string) => void;
    onExtraTab?: (id: string) => void;
    cssClass: string;
    label: string;
    tabContext?: unknown;
    tabCssClass?: string;
    showIcons?: boolean;
}
/** React counterpart of upstream Tabs.svelte. Extra selection is opt-in
 * through the caller's Truesight setting, as on the upstream actor sheets.
 */
export declare function TidyTabs({ tabs, selectedTabId, extraTabs, onTabSelected, onExtraTab, cssClass, label, tabContext, tabCssClass, showIcons, }: Props): import("react").JSX.Element;
export {};

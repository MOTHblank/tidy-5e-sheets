import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { type ConfigurableTab, type ConfigurableControl, type SheetConfigurationTarget } from '../settings/sheet-configuration';
export declare const SETTINGS_TARGETS: readonly SheetConfigurationTarget[];
export declare const sheetTypeLabel: (type: string) => string;
export declare function settingsTabsFor(target: SheetConfigurationTarget, api: ProjetoRpgTidyApi): ConfigurableTab[];
type TabRow = ConfigurableTab & {
    show: boolean;
};
/** Preserve the draft for surviving tabs as extensions mount or dispose. */
export declare function reconcileRegisteredTabRows(previous: readonly TabRow[], current: readonly TabRow[]): TabRow[];
/** SortableListbox.svelte and TabConfigurationSortableListbox.svelte: preserve
 * native list hierarchy and keyboard reorder, without Foundry's ownership levels. */
export declare function TabConfigurationEditor({ target, tabs, onSaved }: {
    target: SheetConfigurationTarget;
    tabs: readonly ConfigurableTab[];
    onSaved?: () => void;
}): import("react").JSX.Element;
/** Header control configuration applies only to registered optional controls.
 * Lock, close, host actions and permissions remain outside this editor. */
export declare function HeaderControlConfigurationEditor({ target, controls }: {
    target: SheetConfigurationTarget;
    controls: readonly ConfigurableControl[];
}): import("react").JSX.Element;
export declare function SidebarPreferencesEditor({ characterId }: {
    characterId: string;
}): import("react").JSX.Element;
export declare function WorldSheetConfiguration({ api }: {
    api?: ProjetoRpgTidyApi;
}): import("react").JSX.Element;
export {};

import type { SheetTabsConfiguration, TidySettingsState, SheetHeaderControlConfiguration } from './types';
export interface SheetConfigurationTarget {
    documentName: string;
    type: string;
    id?: string;
}
export interface ConfigurableTab {
    id: string;
    title: string;
    iconClass?: string;
}
export interface ConfigurableControl {
    id: string;
    label: string;
    icon: string;
}
/** Preferences are presentation only. Callers must filter host permissions and
 * capabilities before applying them; persisted IDs cannot grant access. */
export declare function effectiveTabConfiguration(settings: TidySettingsState, target: SheetConfigurationTarget): SheetTabsConfiguration | undefined;
export declare function documentConfigurationKey(target: SheetConfigurationTarget): string;
export declare function configuredTabRows<T extends ConfigurableTab>(tabs: readonly T[], config?: SheetTabsConfiguration): (T & {
    show: boolean;
})[];
export declare function applyTabConfiguration<T extends ConfigurableTab>(tabs: readonly T[], config?: SheetTabsConfiguration): T[];
export declare function toTabConfiguration(rows: readonly (ConfigurableTab & {
    show: boolean;
})[], previous?: SheetTabsConfiguration): SheetTabsConfiguration;
export declare function useConfiguredTabs<T extends ConfigurableTab>(tabs: readonly T[], target: SheetConfigurationTarget): T[];
export declare function partitionHeaderControls<T extends ConfigurableControl>(controls: readonly T[], config?: SheetHeaderControlConfiguration): {
    header: T[];
    menu: T[];
};
export declare function effectiveHeaderConfiguration(settings: TidySettingsState, target: SheetConfigurationTarget): SheetHeaderControlConfiguration | undefined;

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
/** Change only the supplied optional controls; unavailable registrations keep their preferences. */
export declare function setHeaderControlLocation(menu: readonly string[], ids: readonly string[], location: 'menu' | 'header'): string[];
/** Merge the current registered draft into the latest scoped configuration. */
export declare function toHeaderControlConfiguration(controls: readonly ConfigurableControl[], menu: readonly string[], previous?: SheetHeaderControlConfiguration): SheetHeaderControlConfiguration;
/** Move a stable tab ID into an insertion gap in the displayed order. */
export declare function moveTabToGap<T extends {
    id: string;
}>(rows: readonly T[], id: string, gap: number): T[];
/** Scoped reset: delete only the requested override; keep unrelated types and documents. */
export declare function withoutDocumentConfiguration<T>(all: Record<string, T>, target: SheetConfigurationTarget): Record<string, T>;
export declare function withoutTypeConfiguration<T>(all: Record<string, Record<string, T>>, target: SheetConfigurationTarget): Record<string, Record<string, T>>;
export declare function tabDraftSignature(rows: readonly (ConfigurableTab & {
    show: boolean;
})[]): string;
export declare function headerDraftSignature(controls: readonly ConfigurableControl[], menu: readonly string[]): string;
/** Include inherited state in conflict detection even if the editor has an override. */
export declare function configurationSnapshot(settings: TidySettingsState, target: SheetConfigurationTarget, kind: 'tabs' | 'header'): string;

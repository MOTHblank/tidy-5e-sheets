import type { ProjetoRpgTabDefinition } from '../ProjetoRpgTidyApi';
import { type SheetConfigurationTarget } from '../settings/sheet-configuration';
export type ActorTabDefinition = ProjetoRpgTabDefinition & {
    available?: boolean;
};
/** Match upstream actor Tabs/TabContents: Ctrl-click adds an extra tab in
 * Truesight, ordinary selection clears extras. Never expose unavailable host
 * panels or allow an extension to shadow a reserved built-in identifier.
 */
export declare function useActorTabs(builtIns: readonly ActorTabDefinition[], extensions: readonly ProjetoRpgTabDefinition[], initialTab: string, target: SheetConfigurationTarget): {
    tabs: ProjetoRpgTabDefinition[];
    selectedTabId: string;
    extraTabs: Set<string>;
    selectTab: (id: string) => void;
    onExtraTab: ((id: string) => void) | undefined;
    isTabActive: (id: string) => boolean;
    isTabAvailable: (id: string) => boolean;
    customTabs: ProjetoRpgTabDefinition[];
    contentsClass: string;
    contentsStyle: {
        gridTemplateColumns: string;
    } | undefined;
};

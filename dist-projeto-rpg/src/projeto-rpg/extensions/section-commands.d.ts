import type { ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { ContextMenuItem } from '../context-menu/FloatingContextMenu';
export declare const CHARACTER_SECTION_COMMAND_TABS: readonly ["actions", "inventory", "spellbook", "features"];
export type CharacterSectionCommandTab = typeof CHARACTER_SECTION_COMMAND_TABS[number];
export type ProjetoRpgSectionCommandContext = Readonly<{
    sheetKind: 'character';
    documentId: string;
    tab: CharacterSectionCommandTab;
    sectionKey: string;
    /** Number of rows in the currently filtered section model. No rows are exposed. */
    rowCount: number;
    collapsed: boolean;
    canEdit: boolean;
}>;
export interface ProjetoRpgSectionCommand {
    id: string;
    label: string;
    icon?: string;
    /** Explicitly false for commands that are useful in read-only views. */
    requiresEdit?: boolean;
    visible?: (context: ProjetoRpgSectionCommandContext) => boolean;
    enabled?: (context: ProjetoRpgSectionCommandContext) => boolean;
    onSelect: (context: ProjetoRpgSectionCommandContext) => void | Promise<void>;
}
export type RegisteredSectionCommand = ProjetoRpgSectionCommand & {
    readonly registration: symbol;
};
type LiveSection = {
    api: ProjetoRpgTidyApi;
    context: ProjetoRpgSectionCommandContext;
    onError?: (message: string) => void;
};
export declare function characterSectionContext(documentId: string, canEdit: boolean, tab: string, sectionKey: string, rowCount: number, collapsed: boolean): ProjetoRpgSectionCommandContext | undefined;
export declare function buildSectionExtensionItems(initial: LiveSection, readLive: () => LiveSection | undefined): ContextMenuItem[];
export {};

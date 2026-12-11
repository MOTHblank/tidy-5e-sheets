import type { ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { ContextMenuItem } from '../context-menu/FloatingContextMenu';
export type ProjetoRpgRowCommandPlacement = 'menu' | 'inline';
export type ProjetoRpgRowCommandContext = Readonly<{
    sheetKind: 'character';
    documentId: string;
    tab: 'inventory' | 'spellbook' | 'actions';
    sectionKey: string;
    rowKind: 'inventory' | 'spell';
    /** Host-projected item instance ID or spell definition ID. */
    rowId: string;
    /** Source-qualified identity of the rendered row. */
    rowKey: string;
    label: string;
    canEdit: boolean;
}>;
export interface ProjetoRpgRowCommand {
    id: string;
    label: string;
    icon?: string;
    rowKind: ProjetoRpgRowCommandContext['rowKind'];
    placement?: ProjetoRpgRowCommandPlacement;
    /** Explicitly false for commands that are useful in read-only views. */
    requiresEdit?: boolean;
    visible?: (context: ProjetoRpgRowCommandContext) => boolean;
    enabled?: (context: ProjetoRpgRowCommandContext) => boolean;
    onSelect: (context: ProjetoRpgRowCommandContext) => void | Promise<void>;
}
export type RegisteredRowCommand = ProjetoRpgRowCommand & {
    readonly registration: symbol;
};
type LiveRow = {
    api: ProjetoRpgTidyApi;
    context: ProjetoRpgRowCommandContext;
    onError?: (message: string) => void;
};
export type RowExtensionItems = Readonly<{
    menu: readonly ContextMenuItem[];
    inline: readonly ContextMenuItem[];
}>;
export declare const emptyRowExtensionItems: RowExtensionItems;
export declare function characterRowCommandContext(documentId: string, canEdit: boolean, tab: string, sectionKey: string, rowKind: ProjetoRpgRowCommandContext['rowKind'], rowId: string, rowKey: string, label: string): ProjetoRpgRowCommandContext | undefined;
export declare function buildRowExtensionItems(initial: LiveRow, readLive: (placement: ProjetoRpgRowCommandPlacement) => LiveRow | undefined): RowExtensionItems;
export {};

import { type SectionAssignmentDrag } from '../features/section-assignment-drag';
import { type LayoutEntry, type TableDomain } from '../features/table-layout';
import { type ReactNode, type DragEventHandler, type MouseEventHandler } from 'react';
/** Port of TidyItemTable, TidyTable, TidyItemTableRow, TidyTableRow and
 * ItemsActionBar at kgar/foundry-vtt-tidy-5e-sheets@f4e01c7.
 * Host data/actions are supplied as props rather than Foundry documents. */
export interface ItemColumn {
    key: string;
    label: ReactNode;
    widthRems: number;
    priority: number;
}
export declare function visibleItemColumns(columns: readonly ItemColumn[], widthPx: number, rootFontPx: number, actionsWidthRems: number, minPrimaryRems?: number): ItemColumn[];
export type ItemSort = 'original' | 'name';
export declare function useItemTableControls(documentId: string, tab: string, sheetType?: string, canConfigure?: boolean): {
    search: string;
    setSearch: import("react").Dispatch<import("react").SetStateAction<string>>;
    sort: ItemSort;
    setSort: import("react").Dispatch<import("react").SetStateAction<ItemSort>>;
    collapsed: ReadonlySet<string>;
    toggle: (key: string) => void;
    allCollapsed: (keys: readonly string[]) => boolean;
    toggleAll: (keys: readonly string[]) => void;
    tab: string;
    canConfigure: boolean;
    layout: import("../features/table-layout").TableLayout;
    updateLayout: (transform: (value: import("../features/table-layout").TableLayout) => import("../features/table-layout").TableLayout) => void;
    customSections: {
        scopeKey: string;
        assignments: Record<string, string>;
        sectionOrder: string[];
        assignSection: (entryId: string, sectionName: string | null) => void;
        assignIfCurrent: (entryId: string, previous: string | undefined, sectionName: string | null) => void;
        setSectionOrder: (order: string[]) => void;
        renameSection: (key: string, name: string | null) => void;
    };
    sectionDrag: import("react").RefObject<SectionAssignmentDrag | null>;
    globalSectionNames: string[];
    emptyGlobalSections: string[];
    orderSections: <T extends {
        key: string;
    }>(entries: readonly T[]) => T[];
    actionKeys: (domain: TableDomain, keys: readonly string[]) => string[];
};
export type ItemTableControls = ReturnType<typeof useItemTableControls>;
export declare function sortItems<T>(items: readonly T[], sort: ItemSort, name: (item: T) => string): T[];
export declare function matchesItem(search: string, ...values: string[]): boolean;
export declare function ItemsActionBar({ controls, sectionKeys, configSections, children, placeholder, disableCollapse, configTab }: {
    controls: ItemTableControls;
    sectionKeys: readonly string[];
    configSections?: readonly LayoutEntry[];
    children?: ReactNode;
    placeholder?: string;
    disableCollapse?: boolean;
    configTab?: string;
}): import("react").JSX.Element;
export declare function TidyItemTable<T>({ sectionKey, title, rows, columns, actionWidthRems, minPrimaryRems, controls, renderRow, className, empty, headerEnd, headerActions, forceOpen }: {
    sectionKey: string;
    title: ReactNode;
    rows: readonly T[];
    columns?: readonly ItemColumn[];
    actionWidthRems?: number;
    minPrimaryRems?: number;
    controls: ItemTableControls;
    renderRow: (row: T, columns: readonly ItemColumn[], index: number) => ReactNode;
    className?: string;
    empty?: ReactNode;
    headerEnd?: ReactNode;
    headerActions?: ReactNode;
    forceOpen?: boolean;
}): import("react").JSX.Element | null;
export declare function TidyItemRow({ id, kind, name, icon, image, subtitle, equipped, expanded, onExpand, onUse, iconExpands, useLabel, useIcon, useExpanded, onOpen, onDragStart, onContextMenu, state, columns, cell, actions, actionWidthRems, summary, afterRow, className }: {
    id: string;
    kind: string;
    name: string;
    icon: string;
    image?: string;
    subtitle?: ReactNode;
    equipped?: boolean;
    expanded?: boolean;
    onExpand?: () => void;
    onUse?: () => void;
    iconExpands?: boolean;
    useLabel?: string;
    useIcon?: string;
    useExpanded?: boolean;
    onOpen?: () => void;
    onDragStart?: DragEventHandler<HTMLButtonElement>;
    onContextMenu?: MouseEventHandler<HTMLDivElement>;
    state?: ReactNode;
    columns?: readonly ItemColumn[];
    cell?: (key: string) => ReactNode;
    actions?: ReactNode;
    actionWidthRems?: number;
    summary?: ReactNode;
    afterRow?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function FavoriteAction({ active, toggle }: {
    active: boolean;
    toggle: () => void;
}): import("react").JSX.Element;

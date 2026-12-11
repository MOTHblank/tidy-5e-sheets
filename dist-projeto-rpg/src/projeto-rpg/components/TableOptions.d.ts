import { type LayoutEntry, type TableLayout } from '../features/table-layout';
/** SheetTabOptions.svelte section options + standalone column/action partitions.
 * The latter are local adapters to the upstream column and row action runtimes. */
export declare function TableOptions({ tab, sections, layout, onSave, onClose }: {
    tab: string;
    sections: readonly LayoutEntry[];
    layout: TableLayout;
    onSave: (value: TableLayout) => void;
    onClose: () => void;
}): import("react").JSX.Element;

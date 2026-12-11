export interface SortableConfigurationRow {
    id: string;
    title: string;
    iconClass?: string;
    show?: boolean;
}
/** Shared Quadrone SortableListbox presentation. Reorder and visibility are caller-owned preferences. */
export declare function SortableConfigurationList({ rows, label, heading, visibilityHeading, onReorder, onToggle }: {
    rows: readonly SortableConfigurationRow[];
    label: string;
    heading?: string;
    visibilityHeading?: string;
    onReorder: (ids: string[]) => void;
    onToggle?: (id: string) => void;
}): import("react").JSX.Element;

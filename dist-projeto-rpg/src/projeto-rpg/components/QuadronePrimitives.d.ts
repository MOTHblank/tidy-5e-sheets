import { type MouseEvent as ReactMouseEvent, type ReactNode, type RefObject } from 'react';
/** Quadrone progress meter bar (`.meter.progress`). */
export declare function MeterBar({ value, max, variant, label, title, onClick, }: {
    value: number;
    max: number;
    variant?: 'hit-points' | 'hit-die' | 'encumbrance' | 'capacity' | string;
    label?: ReactNode;
    title?: string;
    onClick?: () => void;
}): import("react").JSX.Element;
/** Interactive pip tracker for spell slots, feature uses, and limited pools. */
export declare function PipTracker({ current, max, canEdit, label, onChange, }: {
    current: number;
    max: number;
    canEdit?: boolean;
    label?: string;
    onChange?: (nextCurrent: number) => void;
}): import("react").JSX.Element | null;
/** Accessible Quadrone toggle switch. */
export declare function TidyToggle({ checked, label, disabled, onChange, }: {
    checked: boolean;
    label?: string;
    disabled?: boolean;
    onChange: (next: boolean) => void;
}): import("react").JSX.Element;
/** Collapsible Quadrone table section (`.tidy-table`). */
export declare function CollapsibleSection({ sectionKey, title, icon, count, open, onToggle, onContextMenu, headerColumns, children, }: {
    sectionKey: string;
    title: string;
    icon?: string;
    count?: number;
    open: boolean;
    onToggle: () => void;
    onContextMenu?: (e: ReactMouseEvent) => void;
    headerColumns?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
/** Expandable inline summary drawer for items, spells, or features. */
export declare function InlineDrawer({ open, children, }: {
    open: boolean;
    children: ReactNode;
}): import("react").JSX.Element | null;
/** Quadrone pill list (`.pills`). */
export declare function PillList({ items, size, }: {
    items: readonly string[];
    size?: 'small' | 'medium';
}): import("react").JSX.Element | null;
/** Pinned quick-access card (`.pin-card`) for Character Sheet / Sidebar. */
export declare function PinCard({ title, subtitle, badge, icon, onClick, onUnpin, onContextMenu, }: {
    title: string;
    subtitle?: string;
    badge?: string;
    icon?: string;
    onClick?: () => void;
    onUnpin?: () => void;
    onContextMenu?: (e: ReactMouseEvent) => void;
}): import("react").JSX.Element;
/** Decorative gold filigree separator. */
export declare function FiligreeDivider(): import("react").JSX.Element;
/** Standard Quadrone search & filter action bar. */
export declare function SearchActionBar({ value, placeholder, onChange, trailing, }: {
    value: string;
    placeholder: string;
    onChange: (next: string) => void;
    trailing?: ReactNode;
}): import("react").JSX.Element;
/** ResizeObserver hook for responsive Quadrone column hiding. */
export declare function useResizeWidth(ref: RefObject<HTMLElement | null>): number;

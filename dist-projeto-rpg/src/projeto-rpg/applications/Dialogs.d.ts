import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { JournalEntry } from '../tabs/JournalTab';
export interface DocumentSheetDialogProps {
    title: string;
    subtitle?: string;
    /** Additional native dialog selectors, e.g. tidy-sheet-settings. */
    dialogClass?: string;
    iconClass?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm?: () => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
    children: ReactNode;
}
/**
 * 1-to-1 React port of `DocumentSheetDialog.svelte.ts`.
 */
export declare function DocumentSheetDialog({ title, subtitle, dialogClass, iconClass, confirmLabel, cancelLabel, onConfirm, onClose, api, children, }: DocumentSheetDialogProps): import("react").JSX.Element;
/**
 * 1-to-1 React port of `JournalEntryApplication.svelte.ts`.
 */
export declare function JournalEntryDialog({ entry, canEdit, onSave, onDelete, onClose, }: {
    entry: JournalEntry;
    canEdit?: boolean;
    onSave: (next: JournalEntry) => void;
    onDelete?: () => void;
    onClose: () => void;
}): import("react").JSX.Element;
/**
 * 1-to-1 React port of `SectionSelectorApplication.svelte.ts`.
 */
export declare function SectionSelectorDialog({ itemName, currentSection, availableSections, onSelectSection, onClose, }: {
    itemName: string;
    currentSection?: string;
    availableSections: readonly string[];
    onSelectSection: (sectionName: string | null) => void;
    onClose: () => void;
}): import("react").JSX.Element;
/**
 * 1-to-1 React port of `MaxPreparedSpellsConfigFormApplication.svelte.ts`.
 */
export declare function MaxPreparedSpellsDialog({ className, currentFormula, derivedValue, onSave, onClose, }: {
    className: string;
    currentFormula: string;
    derivedValue: number;
    onSave: (formula: string) => void;
    onClose: () => void;
}): import("react").JSX.Element;

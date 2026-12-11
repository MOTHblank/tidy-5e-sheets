import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { JournalEntry } from '../tabs/JournalTab';
import type { TidyTheme } from '../types';
export interface DocumentSheetDialogProps {
    title: string;
    subtitle?: string;
    /** Additional native dialog selectors, e.g. tidy-sheet-settings. */
    dialogClass?: string;
    iconClass?: string;
    confirmLabel?: string;
    /** Applications with native in-content controls do not need a second footer. */
    hideFooter?: boolean;
    /** Native application-specific footer, when the shared confirm/cancel bar is unsuitable. */
    footerContent?: ReactNode;
    initialTheme?: TidyTheme;
    contentClass?: string;
    cancelLabel?: string;
    onConfirm?: () => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
    children: ReactNode;
}
/**
 * 1-to-1 React port of `DocumentSheetDialog.svelte.ts`.
 */
export declare function DocumentSheetDialog({ title, subtitle, dialogClass, iconClass, confirmLabel, hideFooter, footerContent, initialTheme, contentClass, cancelLabel, onConfirm, onClose, api, children, }: DocumentSheetDialogProps): import("react").JSX.Element;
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
export declare function SectionSelectorDialog({ itemName, currentSection, availableSections, initialTheme, onSelectSection, onClose, }: {
    itemName: string;
    currentSection?: string;
    availableSections: readonly string[];
    initialTheme?: TidyTheme;
    onSelectSection: (sectionName: string | null) => void;
    onClose: () => void;
}): import("react").JSX.Element;
/**
 * React presentation of MaxPreparedSpellsConfig.svelte. The caller must supply
 * an authorized, revision-checked save for the identified class document.
 * Foundry expression syntax is not assumed to be supported by the VTT.
 */
export declare function MaxPreparedSpellsDialog({ className, currentFormula, derivedValue, examples, initialTheme, onSave, onClose, }: {
    className: string;
    currentFormula: string;
    derivedValue?: number;
    /** Only expressions supported and supplied by the authoritative host. */
    examples?: readonly {
        label: string;
        value: string;
    }[];
    initialTheme?: TidyTheme;
    /** Resolve success only after authorization, revision validation and persistence. */
    onSave: (formula: string) => Promise<{
        ok: true;
    } | {
        ok: false;
        message: string;
    }>;
    onClose: () => void;
}): import("react").JSX.Element;

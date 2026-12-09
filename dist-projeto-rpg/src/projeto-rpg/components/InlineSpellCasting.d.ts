import type { ReactNode } from 'react';
/** Standalone host equivalent of upstream row use: Foundry's activity use
 * dialog is unavailable, so mount the host casting workflow after the row.
 * The host owns casting choices, rules and mutation; no local roll/slot logic. */
export declare function InlineSpellCasting({ spellName, onClose, children }: {
    spellName: string;
    onClose: () => void;
    children: ReactNode;
}): import("react").JSX.Element;

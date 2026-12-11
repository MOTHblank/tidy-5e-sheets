import { type ReactNode } from 'react';
import '../../css/foundry-bridge.css';
import type { ProjetoRpgHeaderControl, ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyTheme } from '../types';
import type { ThemeDocumentTarget } from '../theme/types';
export interface SheetWindowProps {
    /** Extra Quadrone sheet classes, e.g. `"actor npc"` or `"item weapon"`. */
    sheetClass: string;
    /** Use the upstream two-column item/container window structure. */
    itemLayout?: boolean;
    /** Optional document ID for per-sheet Theme 3.0 CSS custom properties. */
    sheetId?: string;
    themeTarget?: ThemeDocumentTarget;
    /** When true, omits the full-screen modal backdrop so the sheet fits inside a floating window manager. */
    floating?: boolean;
    title: string;
    subtitle?: string;
    iconClass?: string;
    theme: TidyTheme;
    onToggleTheme: () => void;
    canEdit?: boolean;
    unlocked?: boolean;
    onToggleUnlocked?: () => void;
    editInSidebar?: boolean;
    headerControls?: readonly ProjetoRpgHeaderControl[];
    extensionApi?: ProjetoRpgTidyApi;
    controlContext?: unknown;
    extraHeaderActions?: ReactNode;
    errorBanner?: string | null;
    onDismissError?: () => void;
    onClose: () => void;
    children: ReactNode;
}
/**
 * Shared Quadrone ApplicationV2 modal/window frame used by all ported React sheets
 * (`TidyNpcSheet`, `TidyItemSheet`, `TidyContainerSheet`, `TidyGroupSheet`,
 * `TidyEncounterSheet`, `TidyVehicleSheet`, `TidyFactionSheet`, `TidyActorLimitedSheet`).
 */
export declare function SheetWindow({ sheetClass, itemLayout, sheetId, themeTarget, floating, title, subtitle, iconClass, theme, onToggleTheme, canEdit, unlocked, onToggleUnlocked, editInSidebar, headerControls, extensionApi, controlContext, extraHeaderActions, errorBanner, onDismissError, onClose, children, }: SheetWindowProps): import("react").JSX.Element;

import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyFactionSheetData } from '../host-api';
export interface TidyFactionSheetProps {
    faction: TidyFactionSheetData;
    isGm?: boolean;
    onOpenMember?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    /** Authoritative editing controls supplied by the host. */
    managementPanel?: ReactNode;
    /** Read-only or editable diplomatic relationships. */
    relationshipsPanel?: ReactNode;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eFactionSheetQuadrone` (`FactionSheet.svelte`).
 */
export declare function TidyFactionSheet(props: TidyFactionSheetProps): import("react").JSX.Element;

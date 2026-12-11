import { type ReactNode } from 'react';
import type { TidyCharacterContext } from '../types';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { ConfigurableControl, ConfigurableTab } from '../settings/sheet-configuration';
import type { SyncedSheetPreferences, SyncedSheetPreferenceRecord } from '../host-api';
import { type PersistenceScope } from '../persistence-scope';
import type { ThemeDocumentTarget } from '../theme/types';
/**
 * 1-to-1 React port of `TidySheetSettingsQuadroneApplication.svelte.ts` —
 * per-sheet Theme 3.0 customization (accent color with APCA contrast check,
 * header background, portrait shape, rarity & spellcasting colors).
 */
export interface TidySheetSettingsDialogProps {
    doc: ThemeDocumentTarget;
    sheetTitle: string;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
    tabs?: readonly ConfigurableTab[];
    controls?: readonly ConfigurableControl[];
    characterContext?: TidyCharacterContext;
    initialPane?: 'theme' | 'traits';
}
export declare function TidySheetSettingsDialog(props: TidySheetSettingsDialogProps): import("react").JSX.Element;
/**
 * 1-to-1 React port of `TidyWorldSettingsQuadroneApplication.svelte.ts` —
 * global user/world settings + Theme 3.0 library management with `.tidy5e-theme` import/export.
 */
interface PreferenceSync {
    record: SyncedSheetPreferenceRecord | null;
    save: (expectedRevision: number, settings: SyncedSheetPreferences) => Promise<string | null>;
}
export interface WorldSettingsProps {
    onClose: () => void;
    persistenceScope?: PersistenceScope;
    preferenceSync?: PreferenceSync;
    homebrewPanel?: ReactNode;
    bankedInspirationPanel?: ReactNode;
}
export declare function TidyWorldSettingsDialog(props: WorldSettingsProps): import("react").JSX.Element;
export {};

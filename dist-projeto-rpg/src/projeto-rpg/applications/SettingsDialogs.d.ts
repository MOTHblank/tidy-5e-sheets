import { type PersistenceScope } from '../persistence-scope';
import type { ThemeDocumentTarget } from '../theme/types';
/**
 * 1-to-1 React port of `TidySheetSettingsQuadroneApplication.svelte.ts` —
 * per-sheet Theme 3.0 customization (accent color with APCA contrast check,
 * header background, portrait shape, rarity & spellcasting colors).
 */
export declare function TidySheetSettingsDialog(props: {
    doc: ThemeDocumentTarget;
    sheetTitle: string;
    onClose: () => void;
}): import("react").JSX.Element;
/**
 * 1-to-1 React port of `TidyWorldSettingsQuadroneApplication.svelte.ts` —
 * global user/world settings + Theme 3.0 library management with `.tidy5e-theme` import/export.
 */
export declare function TidyWorldSettingsDialog(props: {
    onClose: () => void;
    persistenceScope?: PersistenceScope;
}): import("react").JSX.Element;

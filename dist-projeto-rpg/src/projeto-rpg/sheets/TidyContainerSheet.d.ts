import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { type TidyDragPayload } from '../features/drag-and-drop';
import type { Currency, TidyContainerSheetData } from '../host-api';
import type { EmbeddedThemeParent } from '../theme/types';
export interface TidyContainerSheetProps {
    /** Explicit Host-confirmed parent for embedded appearance. */
    themeParent?: EmbeddedThemeParent;
    container: TidyContainerSheetData;
    canEdit?: boolean;
    onRemoveItem?: (itemId: string) => void;
    onOpenItem?: (itemId: string) => void;
    canOpenItem?: (itemId: string) => boolean;
    onBack?: () => void;
    onDropItem?: (payload: TidyDragPayload) => void;
    onCreateItem?: () => void;
    onBrowseItems?: () => void;
    onUpdateCurrency?: (currency: Currency) => void;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eContainerSheetQuadrone` (`ContainerSheet.svelte`).
 */
export declare function TidyContainerSheet(props: TidyContainerSheetProps): import("react").JSX.Element;

import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { type TidyDragPayload } from '../features/drag-and-drop';
import type { Currency, TidyContainerSheetData } from '../host-api';
export interface TidyContainerSheetProps {
    container: TidyContainerSheetData;
    canEdit?: boolean;
    onRemoveItem?: (itemId: string) => void;
    onOpenItem?: (itemId: string) => void;
    onDropItem?: (payload: TidyDragPayload) => void;
    onUpdateCurrency?: (currency: Currency) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eContainerSheetQuadrone` (`ContainerSheet.svelte`).
 */
export declare function TidyContainerSheet({ container, canEdit, onRemoveItem, onOpenItem, onDropItem, onUpdateCurrency, onClose, api, }: TidyContainerSheetProps): import("react").JSX.Element;

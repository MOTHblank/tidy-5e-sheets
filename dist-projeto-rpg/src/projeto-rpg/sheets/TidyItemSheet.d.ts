import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyItemSheetData } from '../host-api';
export interface TidyItemSheetProps {
    item: TidyItemSheetData;
    canEdit?: boolean;
    onChange?: (patch: Partial<TidyItemSheetData>) => void;
    onUseActivity?: (activityId: string) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * Unified React port of `Tidy5eItemSheetQuadrone`, covering all 13 Quadrone item subtypes
 * (`background`, `class`, `consumable`, `equipment`, `facility`, `feat`, `loot`, `renown`,
 * `species`, `spell`, `subclass`, `tool`, `weapon`).
 */
export declare function TidyItemSheet({ item, canEdit, onChange, onUseActivity, onClose, api, }: TidyItemSheetProps): import("react").JSX.Element;

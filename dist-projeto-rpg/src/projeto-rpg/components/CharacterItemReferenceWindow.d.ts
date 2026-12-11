import type { TidyItemSheetData } from '../host-api';
import type { TidyCharacterContext } from '../types';
/** Foundry's Sidebar Custom Sections, backed by the same assignments as the actor tables. */
export declare function CharacterItemReferenceWindow({ ctx, item, onClose, onOpenPreparation }: {
    ctx: TidyCharacterContext;
    item: TidyItemSheetData;
    onClose: () => void;
    onOpenPreparation: () => void;
}): import("react").JSX.Element;

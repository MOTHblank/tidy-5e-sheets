import type { TidyItemSheetData } from '../host-api';
import { type SpellbookRow } from '../spellbook';
import type { TidyCharacterContext } from '../types';
type Feature = TidyCharacterContext['sheet']['features'][number];
export declare function spellItemReference(ctx: TidyCharacterContext, row: SpellbookRow, section?: string): TidyItemSheetData;
export declare function pinnedSpellReference(ctx: TidyCharacterContext, id: string, name: string): TidyItemSheetData;
export declare function featureItemReference(ctx: TidyCharacterContext, entry: Feature, section?: string): TidyItemSheetData;
/** Only provide Edit when the character still owns this reference. */
export declare function canConfigureItemReference(ctx: TidyCharacterContext, item: TidyItemSheetData): boolean;
export {};

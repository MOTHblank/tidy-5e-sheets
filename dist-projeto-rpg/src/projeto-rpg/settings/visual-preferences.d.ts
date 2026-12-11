import type { SyncedSheetPreferences } from '../host-api';
import type { TidySettingsState } from './types';
/** Protocol 117 is deliberately narrower than the local settings registry. */
export declare const SYNCED_VISUAL_KEYS: readonly ["colorScheme", "useContextMenu", "swapAbilityScoreAndBonus", "inlineActivitiesPosition", "characterSheetTabOrganization", "referenceTooltipCondition", "referenceTooltipCreatureType", "referenceTooltipFavorite", "referenceTooltipSkill", "referenceTooltipTool", "referenceTooltipMastery", "referenceTooltipProperty"];
export declare function exportVisualPreferences(state: TidySettingsState): SyncedSheetPreferences;
/** Reject incomplete or malformed profiles atomically; ignore unknown fields. */
export declare function importVisualPreferences(value: unknown): SyncedSheetPreferences | undefined;

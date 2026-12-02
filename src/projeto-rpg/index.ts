/**
 * Standalone entry point for the `projeto_rpg` adaptation of Tidy 5e Sheets (Quadrone).
 *
 * Exports all ported Quadrone React sheets:
 * - `TidyCharacterSheet` (+ `TidyHeader`, `TidySidebar`, 6 tabs)
 * - `TidyNpcSheet`
 * - `TidyItemSheet` (all 13 Quadrone item subtypes)
 * - `TidyContainerSheet`
 * - `TidyGroupSheet`
 * - `TidyEncounterSheet`
 * - `TidyVehicleSheet`
 * - `TidyFactionSheet`
 * - `TidyActorLimitedSheet`
 * - `SheetWindow` (shared Quadrone ApplicationV2 shell)
 *
 * Plus the Foundry-free API & bridge layer:
 * - `ProjetoRpgTidyApi` / `tidy5eProjetoRpgApi` (replacement for `Tidy5eSheetsApi`)
 * - `FoundryBridgeAdapter` (replacement for `FoundryAdapter`)
 * - `ProjetoRpgHostBridge` & `createWindowVttBridge` (`window.vtt` IPC contract)
 * - Pure adapter & pt-BR label helpers (`adapter.ts`, `labels.ts`)
 */

export {
  TidyCharacterSheet,
  type TidyCharacterSheetProps,
} from './TidyCharacterSheet';
export { TidyHeader } from './TidyHeader';
export { TidySidebar } from './TidySidebar';
export { ActionsTab } from './tabs/ActionsTab';
export { BiographyTab } from './tabs/BiographyTab';
export { EffectsTab } from './tabs/EffectsTab';
export { FeaturesTab } from './tabs/FeaturesTab';
export { InventoryTab } from './tabs/InventoryTab';
export { SpellbookTab } from './tabs/SpellbookTab';

export { SheetWindow, type SheetWindowProps } from './sheets/SheetWindow';
export { TidyNpcSheet, type TidyNpcSheetProps } from './sheets/TidyNpcSheet';
export { TidyItemSheet, type TidyItemSheetProps } from './sheets/TidyItemSheet';
export { TidyContainerSheet, type TidyContainerSheetProps } from './sheets/TidyContainerSheet';
export { TidyGroupSheet, type TidyGroupSheetProps } from './sheets/TidyGroupSheet';
export { TidyEncounterSheet, type TidyEncounterSheetProps } from './sheets/TidyEncounterSheet';
export { TidyVehicleSheet, type TidyVehicleSheetProps } from './sheets/TidyVehicleSheet';
export { TidyFactionSheet, type TidyFactionSheetProps } from './sheets/TidyFactionSheet';
export { TidyActorLimitedSheet, type TidyActorLimitedSheetProps } from './sheets/TidyActorLimitedSheet';

export {
  ProjetoRpgTidyApi,
  tidy5eProjetoRpgApi,
  type ProjetoRpgContentDefinition,
  type ProjetoRpgHeaderControl,
  type ProjetoRpgSheetConfig,
  type ProjetoRpgTabDefinition,
} from './ProjetoRpgTidyApi';

export { FoundryBridgeAdapter } from './FoundryBridgeAdapter';

export {
  EMPTY_BIO_STUB,
  buildAbilities,
  buildSenses,
  buildSkills,
  buildSpeeds,
  buildSubtitleClasses,
  computeHitDiceSummary,
  computeHpSummary,
  createDefaultRoller,
  createTidyActions,
  resolveCharacterPortrait,
  resolveHeaderMetadata,
  splitModifier,
} from './adapter';

export {
  ABILITIES,
  ABILITY_LABEL,
  CONDITION_LABEL,
  DAMAGE_LABEL,
  MAX_EXHAUSTION_LEVEL,
  SENSE_LABEL,
  SIZE_LABEL,
  SKILL_LABEL,
  SKILLS,
  TABLE_CONDITIONS,
  availableHitDice,
  combatantOptions,
  conditionLabel,
  currentHitPoints,
  damageLabel,
  formatVisionSummary,
  humanizeId,
  isTableCondition,
  nameOf,
  senseLabel,
  signed,
  sizeLabel,
} from './labels';

export type {
  ModifierParts,
  PortraitShape,
  SheetDetail,
  TidyAbilityEntry,
  TidyBiographyStub,
  TidyBuiltInTabId,
  TidyCharacterContext,
  TidyClassSubtitleEntry,
  TidyHostSlots,
  TidySheetActions,
  TidySidebarTabId,
  TidySkillEntry,
  TidySpeedSenseEntry,
  TidyTabId,
  TidyTheme,
} from './types';

export {
  createWindowVttBridge,
  type Ability,
  type ActiveCondition,
  type CharacterSheetView,
  type Condition,
  type ConditionState,
  type CreatureAction,
  type CreatureData,
  type CreatureSpeed,
  type CreatureTrait,
  type Currency,
  type DamageType,
  type DeathSaves,
  type HeldInspirationState,
  type InventoryLine,
  type IpcError,
  type IpcResult,
  type MonsterBlockView,
  type MonsterSpellEntry,
  type MonsterUseLimit,
  type ProjetoRpgDerivedSheet,
  type ProjetoRpgHostBridge,
  type ProjetoRpgIntent,
  type Role,
  type RollState,
  type Roller,
  type Sense,
  type SessionCharacter,
  type SessionState,
  type SessionToken,
  type SheetRollTarget,
  type Size,
  type Skill,
  type Stat,
  type StatPart,
  type TableCondition,
  type TableView,
  type TidyActorLimitedData,
  type TidyContainerItem,
  type TidyContainerSheetData,
  type TidyEncounterMember,
  type TidyEncounterSheetData,
  type TidyFactionMember,
  type TidyFactionSheetData,
  type TidyGroupMember,
  type TidyGroupSheetData,
  type TidyItemActivity,
  type TidyItemAdvancement,
  type TidyItemEffect,
  type TidyItemSheetData,
  type TidyItemSubtype,
  type TidyVehiclePassenger,
  type TidyVehicleSheetData,
  type TidyVehicleStation,
  type VisionProfile,
  type WeaponAttack,
} from './host-api';

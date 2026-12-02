/**
 * Standalone entry point for the `projeto_rpg` adaptation of Tidy 5e Sheets (Quadrone).
 *
 * Exports:
 * - `ProjetoRpgTidyApi` / `tidy5eProjetoRpgApi` (replacement for `Tidy5eSheetsApi`)
 * - `FoundryBridgeAdapter` (replacement for `FoundryAdapter`)
 * - `ProjetoRpgHostBridge` & `createWindowVttBridge` (`window.vtt` IPC contract)
 */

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
  createWindowVttBridge,
  type Ability,
  type ActiveCondition,
  type CharacterSheetView,
  type ConditionState,
  type Currency,
  type DeathSaves,
  type HeldInspirationState,
  type IpcError,
  type IpcResult,
  type ProjetoRpgDerivedSheet,
  type ProjetoRpgHostBridge,
  type ProjetoRpgIntent,
  type Role,
  type SessionCharacter,
  type SessionState,
  type SessionToken,
  type Skill,
  type Stat,
  type StatPart,
  type TableView,
} from './host-api';

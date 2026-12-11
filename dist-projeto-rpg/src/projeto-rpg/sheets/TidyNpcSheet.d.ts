import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { type NpcEffectiveDefenses } from '../components/NpcTraits';
import { type PersistenceScope } from '../persistence-scope';
import { type NpcCombatActions } from '../components/NpcStatblockTables';
import { type NpcFormControls } from '../components/NpcFormControl';
import type { MonsterBlockView, CharacterBiography, SessionToken, NpcRollRequest, NpcRollPreview } from '../host-api';
export interface TidyNpcSheetProps {
    /** Linked map token (optional for compendium-only previews). */
    token?: SessionToken;
    /** Campaign and viewer identity for local journal and settings persistence. */
    persistenceScope?: PersistenceScope;
    /** Pre-loaded `MonsterBlockView` (if omitted, loads via `api.loadMonsterBlock(token.monsterId)`). */
    block?: MonsterBlockView | null;
    /** Host-confirmed current form identity; never infer transformed data from the catalog. */
    resolvedBlockKey?: string;
    formLabel?: string;
    blockStatus?: 'loading' | 'unavailable';
    isGm?: boolean;
    canControlToken?: boolean;
    /** Host-owned persistent inventory; statblock gear remains a separate reference. */
    inventoryPanel?: ReactNode;
    /** Existing host-owned effects and duration controls for the linked token. */
    actorEffectsPanel?: ReactNode;
    /** Existing host combat controls for explicitly supported action IDs. */
    combatActions?: NpcCombatActions;
    /** Host-advertised form selection/reversion, independent of block loading. */
    formControls?: NpcFormControls;
    /** Host computes the current token's modifier, effects and dice; never pass a statblock bonus. */
    onNpcRoll?: (request: NpcRollRequest) => Promise<string | null>;
    rollPreviews?: readonly NpcRollPreview[];
    /** Present only for an authorized NPC; absence is not an empty biography. */
    npcBiography?: CharacterBiography;
    /** Current token defenses, derived by the host from visible state; never used to mutate the statblock. */
    effectiveDefenses?: NpcEffectiveDefenses;
    effectiveDefensesStatus?: 'loading' | 'unavailable';
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eNpcSheetQuadrone` (`NpcSheet.svelte`), aligned with
 * `projeto_rpg`'s `MonsterBlockView`, `CreatureData`, and `monster.*` intents.
 */
export declare function TidyNpcSheet(props: TidyNpcSheetProps): import("react").JSX.Element;

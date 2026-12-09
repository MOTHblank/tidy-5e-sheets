import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { type PersistenceScope } from '../persistence-scope';
import type { MonsterBlockView, SessionToken } from '../host-api';
export interface TidyNpcSheetProps {
    /** Linked map token (optional for compendium-only previews). */
    token?: SessionToken;
    /** Campaign and viewer identity for local journal and settings persistence. */
    persistenceScope?: PersistenceScope;
    /** Pre-loaded `MonsterBlockView` (if omitted, loads via `api.loadMonsterBlock(token.monsterId)`). */
    block?: MonsterBlockView | null;
    isGm?: boolean;
    canControlToken?: boolean;
    /** Host-owned persistent inventory; statblock gear remains a separate reference. */
    inventoryPanel?: ReactNode;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eNpcSheetQuadrone` (`NpcSheet.svelte`), aligned with
 * `projeto_rpg`'s `MonsterBlockView`, `CreatureData`, and `monster.*` intents.
 */
export declare function TidyNpcSheet(props: TidyNpcSheetProps): import("react").JSX.Element;

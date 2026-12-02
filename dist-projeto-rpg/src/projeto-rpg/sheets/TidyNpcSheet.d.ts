import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { MonsterBlockView, SessionToken } from '../host-api';
export interface TidyNpcSheetProps {
    /** Linked map token (optional for compendium-only previews). */
    token?: SessionToken;
    /** Pre-loaded `MonsterBlockView` (if omitted, loads via `api.loadMonsterBlock(token.monsterId)`). */
    block?: MonsterBlockView | null;
    isGm?: boolean;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eNpcSheetQuadrone` (`NpcSheet.svelte`), aligned with
 * `projeto_rpg`'s `MonsterBlockView`, `CreatureData`, and `monster.*` intents.
 */
export declare function TidyNpcSheet({ token, block: providedBlock, isGm, floating, onClose, api, }: TidyNpcSheetProps): import("react").JSX.Element;

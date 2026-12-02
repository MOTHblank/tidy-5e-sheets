import '../css/foundry-bridge.css';
import { type ProjetoRpgTidyApi } from './ProjetoRpgTidyApi';
import type { RollState, TableView } from './host-api';
import type { TidyHostSlots } from './types';
export interface TidyCharacterSheetProps {
    view: TableView;
    characterId: string;
    onClose: () => void;
    /** When true, omits the full-screen modal backdrop so the sheet fits inside a floating window manager. */
    floating?: boolean;
    /** Optional `ProjetoRpgTidyApi` instance (defaults to the `tidy5eProjetoRpgApi` singleton). */
    api?: ProjetoRpgTidyApi;
    /** Optional host-injected React sub-panels (BuildPanel, RollToolbar, CastSpellForm, etc.). */
    slots?: TidyHostSlots;
    /** Optional host roll state (e.g. from `projeto_rpg`'s `useRoller`). Defaults to a `FoundryBridgeAdapter`-backed roller. */
    rollState?: RollState;
}
export declare function TidyCharacterSheet({ view, characterId, onClose, floating, api, slots, rollState, }: TidyCharacterSheetProps): import("react").JSX.Element | null;

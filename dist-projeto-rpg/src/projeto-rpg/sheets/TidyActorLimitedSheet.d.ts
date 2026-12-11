import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyActorLimitedData } from '../host-api';
export interface TidyActorLimitedSheetProps {
    actor: TidyActorLimitedData;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `ActorLimitedSheet.svelte` — read-only public summary shown to
 * players who have limited permission to inspect another character or NPC.
 */
export declare function TidyActorLimitedSheet(props: TidyActorLimitedSheetProps): import("react").JSX.Element;

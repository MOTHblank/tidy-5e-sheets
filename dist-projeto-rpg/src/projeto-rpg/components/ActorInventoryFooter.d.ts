import { type Dispatch, type SetStateAction } from 'react';
import type { TidyCharacterContext } from '../types';
import type { Currency } from '../host-api';
import { type ContainerCurrencyDraft } from '../sheets/container-currency';
/** ActorInventoryFooter.svelte at upstream f4e01c7.
 * Both instances share the one draft owned by InventoryTab. The original
 * height/width container queries determine which currency inputs are visible. */
export declare function ActorInventoryFooter({ ctx, variant, draft, setDraft, onBrowse }: {
    ctx: TidyCharacterContext;
    variant: 'inline' | 'pinned';
    draft: ContainerCurrencyDraft | null;
    setDraft: Dispatch<SetStateAction<ContainerCurrencyDraft | null>>;
    onBrowse?: () => void;
}): import("react").JSX.Element;
/** ActorInventoryFooter.svelte with useAttunement=false and no mutation capability. */
export declare function ReadOnlyActorInventoryFooter({ currency }: {
    currency: Currency;
}): import("react").JSX.Element;

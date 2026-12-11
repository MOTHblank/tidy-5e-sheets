import { type ReactNode } from 'react';
import type { TidyCharacterContext } from '../types';
export type CharacterSettingsKind = 'traits' | 'spells';
/** SpecialTraits.svelte: read the derived traits, edit only through the
 * host's origin, choice and adjustment editors. No direct stat mutation. */
export declare function SpecialTraitsEditor({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
/** SpellSourceItemAssignmentsQuadrone.svelte: multiple sources are preserved,
 * including grants and unknown class attribution. The host owns assignments. */
export declare function SpellSourceAssignmentsEditor({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
export declare function HomebrewSettingsEditor({ hostPanel, bankedInspirationPanel }: {
    hostPanel?: ReactNode;
    bankedInspirationPanel?: ReactNode;
}): import("react").JSX.Element;

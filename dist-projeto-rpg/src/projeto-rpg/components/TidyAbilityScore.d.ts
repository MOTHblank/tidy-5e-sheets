import type { Ability } from '../host-api';
import type { TidyAbilityEntry, TidyCharacterContext } from '../types';
interface Props {
    ctx: TidyCharacterContext;
    ability: TidyAbilityEntry;
    swap: boolean;
    inlineEditable: boolean;
    pending: boolean;
    sourceSnapshot: string;
    onScoreChanged: (ability: Ability, raw: string, snapshot: string) => Promise<void>;
    onOpenScoreEditor: () => void;
}
/** React adaptation of Quadrone character-parts/AbilityScore.svelte.
 * The displayed score is derived; the input edits the stored base score.
 */
export declare function TidyAbilityScore({ ctx, ability, swap, inlineEditable, pending, sourceSnapshot, onScoreChanged, onOpenScoreEditor, }: Props): import("react").JSX.Element;
export {};

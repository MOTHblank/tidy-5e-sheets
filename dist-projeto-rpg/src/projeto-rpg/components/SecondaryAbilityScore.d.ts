import type { MouseEvent } from 'react';
import type { Ability, NpcRollPreview } from '../host-api';
/** Read-only source data variant of AbilityScore.svelte. The caller supplies
 * only supported rolls. No score edit, inferred proficiency or fake save. */
export declare function SecondaryAbilityScore({ ability, score, save, proficient, onCheck, onSave, onCheckMenu, onSaveMenu, contextual, checkPreview, savePreview }: {
    ability: Ability;
    score?: number;
    save?: number;
    proficient?: boolean;
    onCheck?: () => void;
    onSave?: () => void;
    onCheckMenu?: (event: MouseEvent<HTMLButtonElement>) => void;
    onSaveMenu?: (event: MouseEvent<HTMLButtonElement>) => void;
    contextual?: boolean;
    checkPreview?: NpcRollPreview;
    savePreview?: NpcRollPreview;
}): import("react").JSX.Element;

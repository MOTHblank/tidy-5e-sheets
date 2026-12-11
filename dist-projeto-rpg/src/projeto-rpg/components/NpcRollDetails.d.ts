import type { NpcRollPreview, NpcRollTarget } from '../host-api';
export declare function npcRollKey(target: NpcRollTarget): string;
export declare function npcRollLabel(target: NpcRollTarget): string;
export declare function findNpcRollPreview(previews: readonly NpcRollPreview[] | undefined, target: NpcRollTarget): NpcRollPreview | undefined;
/** A contextual preview is a display value only; never pass it to a roll request. */
export declare function npcDisplayedModifier(base: number | undefined, preview?: NpcRollPreview): number | undefined;
export declare function npcRollModeLabel(preview: NpcRollPreview): string;
export declare function npcRollTooltip(preview: NpcRollPreview | undefined, fallback: string): string;
/** Small host-specific status marker inside existing native roll buttons. */
export declare function NpcRollIndicator({ preview, base }: {
    preview?: NpcRollPreview;
    base?: number;
}): import("react").JSX.Element | null;
/** Reuse native sheet dialog styling; selecting a target is inspection only. */
export declare function NpcRollDetails({ previews, target, onSelect, onClose }: {
    previews?: readonly NpcRollPreview[];
    target: NpcRollTarget;
    onSelect: (target: NpcRollTarget) => void;
    onClose: () => void;
}): import("react").JSX.Element;

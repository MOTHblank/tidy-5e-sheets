import type { MonsterBlockView, NpcSkillEntry, Skill, DeclaredRollMode, NpcRollPreview } from '../host-api';
import type { TidyTheme } from '../types';
export declare function npcSkillRows(block: MonsterBlockView): readonly NpcSkillEntry[];
/** NPC variant of SkillsCard.svelte, without filigree. Published totals do
 * not encode a proficiency multiplier; don't infer expertise from a bonus. */
export declare function NpcSkillsCard({ block, sheetId, theme, canRoll, onRoll, onRollWithMode, previews, onInspect }: {
    block: MonsterBlockView;
    sheetId: string;
    theme: TidyTheme;
    canRoll: boolean;
    onRoll: (key: Skill, bonus: number) => void;
    onRollWithMode?: (key: Skill, mode: DeclaredRollMode) => void;
    previews?: readonly NpcRollPreview[];
    onInspect?: (key: Skill) => void;
}): import("react").JSX.Element;

import type { TidyCharacterContext } from '../types';
type ClassEntry = TidyCharacterContext['sheet']['classes'][number];
type LevelContext = {
    sheet: Pick<TidyCharacterContext['sheet'], 'level' | 'complete' | 'levelUp'>;
    character: Pick<TidyCharacterContext['character'], 'steps'>;
};
export declare function classLevelOptions(ctx: LevelContext, entry: ClassEntry): ({
    delta: -1;
    level: number;
    disabled: boolean;
    reason: string;
} | {
    delta: 0;
    level: number;
    disabled: boolean;
    reason: string;
} | {
    delta: 1;
    level: number;
    disabled: boolean;
    reason: string;
})[];
/** Native LevelUpDropdown.svelte delta selector. The host progression sheet
 * confirms and validates each adjacent level change; no derived value is edited. */
export declare function LevelUpDropdown({ ctx, entry, className }: {
    ctx: TidyCharacterContext;
    entry: ClassEntry;
    className?: string;
}): import("react").JSX.Element | null;
export {};

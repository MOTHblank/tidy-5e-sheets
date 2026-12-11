import type { CharacterBiography, CreatureData } from '../host-api';
import type { BiographyEditor } from '../biography';
import type { TidyTheme } from '../types';
/** A small, safe plain-text enrichment: paragraph breaks and Markdown-style
 * emphasis. React escapes all input; Foundry document links and inline rolls
 * remain literal, not executable. */
/** Strip only the emphasis syntax that the visible NPC renderer recognizes. */
export declare function plainNpcDescription(value: string): string;
export declare function EnrichedNpcDescription({ value }: {
    value: string;
}): import("react").JSX.Element;
export declare function NpcBiography({ creature, editor, committed, canEdit, theme }: {
    creature: CreatureData;
    editor: BiographyEditor;
    committed?: CharacterBiography;
    canEdit: boolean;
    theme: TidyTheme;
}): import("react").JSX.Element;

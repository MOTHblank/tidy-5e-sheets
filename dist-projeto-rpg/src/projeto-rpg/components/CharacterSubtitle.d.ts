import type { Stat } from '../host-api';
import type { TidyClassSubtitleEntry, TidySpeedSenseEntry } from '../types';
interface CharacterSubtitleProps {
    speeds: readonly TidySpeedSenseEntry[];
    senses: readonly TidySpeedSenseEntry[];
    size: string | null;
    species: string | null;
    alignment: string;
    classes: readonly TidyClassSubtitleEntry[];
    basicTheme: boolean;
    inspectSpeed?: (label: string, stat: Stat) => void;
}
/** React counterpart to CharacterSubtitle.svelte. Keep secondary movement in
 * the traits/sidebar projection rather than crowding the header with it. */
export declare function CharacterSubtitle({ speeds, senses, size, species, alignment, classes, basicTheme, inspectSpeed, }: CharacterSubtitleProps): import("react").JSX.Element;
export {};

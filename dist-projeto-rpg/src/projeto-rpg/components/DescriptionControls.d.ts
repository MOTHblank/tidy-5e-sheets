import type { TidyTheme } from '../types';
/** DescriptionControls.svelte: plain text, without Foundry UUID or roll enrichment. */
export declare function DescriptionControls({ label, value, theme, active, onError, onEdit }: {
    label: string;
    value: string;
    theme: TidyTheme;
    active: boolean;
    onError: (error: string | null) => void;
    onEdit?: (() => void) | undefined;
}): import("react").JSX.Element;

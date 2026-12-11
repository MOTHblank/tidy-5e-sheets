import type { TidyTheme } from '../types';
interface DescriptionControlsProps {
    label: string;
    value: string;
    plainText?: string | undefined;
    theme: TidyTheme;
    active: boolean;
    onError: (error: string | null) => void;
    onEdit?: (() => void) | undefined;
}
/** DescriptionControls.svelte: no Foundry enrichment or implicit chat publication. */
export declare function DescriptionControls(props: DescriptionControlsProps): import("react").JSX.Element;
export {};

import type { ProjetoRpgHeaderControl } from '../ProjetoRpgTidyApi';
import { type SheetConfigurationTarget } from '../settings/sheet-configuration';
export declare function ConfiguredHeaderControls({ controls, target, context, onError }: {
    controls: readonly ProjetoRpgHeaderControl[];
    target?: SheetConfigurationTarget;
    context: unknown;
    onError?: (message: string) => void;
}): import("react").JSX.Element;

import type { TidyAdvancementConfiguration as Config } from '../../host-api';
export declare function AdvancementConfigurationFields({ type, value, onChange }: {
    type: string;
    value: Config | undefined;
    onChange: (c: Config | undefined) => void;
}): import("react").JSX.Element | null;

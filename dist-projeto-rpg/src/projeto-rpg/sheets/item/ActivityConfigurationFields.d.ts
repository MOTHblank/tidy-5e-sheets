import type { TidyActivityConfiguration as Config, TidyItemEffect } from '../../host-api';
export declare function ActivityConfigurationFields({ type, value, effects, onChange }: {
    type: string;
    value: Config | undefined;
    effects: readonly TidyItemEffect[];
    onChange: (value: Config) => void;
}): import("react").JSX.Element;

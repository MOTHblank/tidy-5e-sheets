import type { TidyActivityConfiguration as Config, TidyItemEffect } from '../../host-api';
type ConfigurationSection = 'activation' | 'roll' | 'resources' | 'effects';
export declare function activityConfigurationSections(type: string): readonly {
    id: ConfigurationSection;
    label: string;
}[];
export declare function ActivityConfigurationFields({ type, value, effects, onChange }: {
    type: string;
    value: Config | undefined;
    effects: readonly TidyItemEffect[];
    onChange: (value: Config) => void;
}): import("react").JSX.Element;
export {};

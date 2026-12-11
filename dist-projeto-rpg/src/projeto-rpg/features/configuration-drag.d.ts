export declare const CONFIGURATION_SORT_MIME = "application/x-tidy5e-configuration-sort";
export interface ConfigurationDrag {
    id: string;
    order: readonly string[];
}
export declare function validConfigurationOrder(order: readonly string[]): boolean;
export declare function currentConfigurationDrag(drag: ConfigurationDrag | null, order: readonly string[], types: readonly string[]): drag is ConfigurationDrag;

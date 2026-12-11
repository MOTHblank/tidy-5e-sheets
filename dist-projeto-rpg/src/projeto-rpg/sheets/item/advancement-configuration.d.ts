import type { TidyAdvancementConfiguration as Config, TidyItemAdvancement } from '../../host-api';
export declare const SCALE_TYPES: {
    readonly string: "Texto";
    readonly number: "Número";
    readonly cr: "ND";
    readonly dice: "Dados";
    readonly distance: "Distância";
    readonly usage: "Usos";
};
export declare const TRAIT_MODES: {
    readonly default: "Padrão";
    readonly expertise: "Especialização";
    readonly forcedExpertise: "Especialização forçada";
    readonly upgrade: "Aprimorar";
    readonly mastery: "Maestria";
};
export declare const SPELL_METHODS: {
    readonly atwill: "À vontade";
    readonly innate: "Inata";
    readonly ritual: "Ritual";
    readonly pact: "Pacto";
    readonly spell: "Magia";
};
export declare const USAGE_PERIODS: {
    [k: string]: "Descanso curto" | "Descanso longo" | "Iniciativa" | "Início do turno" | "Fim do turno" | "Dia" | "Amanhecer" | "Anoitecer" | "Turno" | "Recarga (d6)";
};
export declare const uniqueLevels: (rows: readonly {
    level: number;
}[], min?: number) => boolean;
export declare function nextAdvancementLevel(rows: readonly {
    level: number;
}[], min?: number): number | undefined;
export declare const validAdvancementReferences: (values: readonly string[]) => boolean;
type Scale = Extract<Config, {
    kind: 'ScaleValue';
}>;
export declare function validScaleRow(type: Scale['valueType'], row: Scale['scale'][number]): boolean;
export declare function validAdvancementConfiguration(v: Config | undefined, type: string): boolean;
export declare function defaultAdvancementConfiguration(type: string): Config | undefined;
export declare function hitDieLabels(value: string | number | boolean | undefined): string[];
/** Match the native value column without interpreting advancement declarations. */
export declare function advancementValueLabel(entry: TidyItemAdvancement): string | undefined;
export declare function advancementConfigurationLabels(v: Config | undefined): string[];
export {};

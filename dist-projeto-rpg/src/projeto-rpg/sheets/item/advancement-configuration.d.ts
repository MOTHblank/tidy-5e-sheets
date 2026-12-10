import type { TidyAdvancementConfiguration as Config } from '../../host-api';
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
    [k: string]: "Descanso curto" | "Descanso longo" | "Iniciativa" | "Dia" | "Início do turno" | "Fim do turno" | "Amanhecer" | "Anoitecer" | "Turno" | "Recarga (d6)";
};
export declare function validAdvancementConfiguration(v: Config | undefined, type: string): boolean;
export declare function defaultAdvancementConfiguration(type: string): Config | undefined;
export declare function hitDieLabels(value: string | number | boolean | undefined): string[];
export declare function advancementConfigurationLabels(v: Config | undefined): string[];

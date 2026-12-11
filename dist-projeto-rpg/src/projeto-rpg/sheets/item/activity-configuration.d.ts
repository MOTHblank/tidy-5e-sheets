import type { TidyActivityConfiguration, TidyItemEffect } from '../../host-api';
export declare const ACTIVATION: {
    readonly action: "Ação";
    readonly bonus: "Ação bônus";
    readonly reaction: "Reação";
    readonly minute: "Minuto";
    readonly hour: "Hora";
    readonly day: "Dia";
    readonly longRest: "Descanso longo";
    readonly shortRest: "Descanso curto";
    readonly encounter: "Encontro";
    readonly turnStart: "Início do turno";
    readonly turnEnd: "Fim do turno";
    readonly legendary: "Ação lendária";
    readonly mythic: "Ação mítica";
    readonly lair: "Ação de covil";
    readonly crew: "Tripulação";
    readonly special: "Especial";
};
export declare const DISTANCE: {
    readonly ft: "ft";
    readonly mi: "mi";
    readonly m: "m";
    readonly km: "km";
};
export declare const RANGE: {
    readonly self: "Pessoal";
    readonly touch: "Toque";
    readonly spec: "Especial";
    readonly any: "Qualquer distância";
    readonly ft: "ft";
    readonly mi: "mi";
    readonly m: "m";
    readonly km: "km";
};
export declare const AFFECTS: {
    readonly self: "Próprio";
    readonly ally: "Aliado";
    readonly enemy: "Inimigo";
    readonly creature: "Criatura";
    readonly object: "Objeto";
    readonly space: "Espaço";
    readonly creatureOrObject: "Criatura ou objeto";
    readonly any: "Qualquer alvo";
    readonly willing: "Criatura voluntária";
};
export declare const AREA: {
    readonly circle: "Círculo";
    readonly cone: "Cone";
    readonly cube: "Cubo";
    readonly cylinder: "Cilindro";
    readonly line: "Linha";
    readonly radius: "Emanação";
    readonly ring: "Anel";
    readonly sphere: "Esfera";
    readonly square: "Quadrado";
    readonly wall: "Parede";
};
export declare const CONSUMPTION: {
    readonly activityUses: "Usos da atividade";
    readonly itemUses: "Usos do item";
    readonly material: "Material";
    readonly hitDice: "Dados de vida";
    readonly spellSlots: "Espaços de magia";
    readonly attribute: "Atributo";
};
export declare const RECOVERY_PERIOD: {
    readonly lr: "Descanso longo";
    readonly sr: "Descanso curto";
    readonly day: "Dia";
    readonly dawn: "Amanhecer";
    readonly dusk: "Anoitecer";
    readonly initiative: "Iniciativa";
    readonly turnStart: "Início do turno";
    readonly turnEnd: "Fim do turno";
    readonly turn: "Turno";
    readonly recharge: "Recarga (d6)";
};
export declare const RECOVERY_TYPE: {
    readonly recoverAll: "Recuperar tudo";
    readonly loseAll: "Perder tudo";
    readonly formula: "Fórmula de recuperação";
};
export declare const SCALING_MODE: {
    readonly amount: "Quantidade";
    readonly level: "Círculo de magia";
};
export declare const RECHARGE_THRESHOLD: {
    readonly '2': "2–6";
    readonly '3': "3–6";
    readonly '4': "4–6";
    readonly '5': "5–6";
    readonly '6': "6";
};
export declare const DURATION_SCALAR: {
    readonly turn: "Turno";
    readonly round: "Rodada";
    readonly minute: "Minuto";
    readonly hour: "Hora";
    readonly day: "Dia";
    readonly month: "Mês";
    readonly year: "Ano";
};
export declare const DURATION: {
    readonly disp: "Até dissipar";
    readonly dstr: "Até dissipar ou ativar";
    readonly perm: "Permanente";
    readonly spec: "Especial";
    readonly turn: "Turno";
    readonly round: "Rodada";
    readonly minute: "Minuto";
    readonly hour: "Hora";
    readonly day: "Dia";
    readonly month: "Mês";
    readonly year: "Ano";
    readonly inst: "Instantânea";
};
export declare const scalarDuration: (units: string) => boolean;
export declare const scalarActivation: (type: string) => boolean;
export declare const scalarRange: (units: string) => boolean;
export declare const areaWidth: (type: string) => boolean;
export declare const areaHeight: (type: string) => boolean;
export declare function availableEffectDefinitions(effects: readonly TidyItemEffect[]): TidyItemEffect[];
export declare function validActivityConfiguration(configuration: TidyActivityConfiguration | undefined, type: string, effects?: readonly TidyItemEffect[]): boolean;
export declare function activityConfigurationLabels(config: TidyActivityConfiguration | undefined, effects?: readonly TidyItemEffect[]): string[];

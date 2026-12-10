import type { TidySpecialActivityConfiguration as Special } from '../../host-api';
export declare const SPELL_PROPERTIES: {
    readonly vocal: "Verbal";
    readonly somatic: "Somático";
    readonly material: "Material";
    readonly concentration: "Concentração";
    readonly ritual: "Ritual";
};
export declare const CREATURE_SIZES: {
    readonly tiny: "Miúdo";
    readonly sm: "Pequeno";
    readonly med: "Médio";
    readonly lg: "Grande";
    readonly huge: "Enorme";
    readonly grg: "Colossal";
};
export declare const CREATURE_TYPES: {
    readonly aberration: "Aberração";
    readonly beast: "Besta";
    readonly celestial: "Celestial";
    readonly construct: "Constructo";
    readonly dragon: "Dragão";
    readonly elemental: "Elemental";
    readonly fey: "Feérico";
    readonly fiend: "Ínfero";
    readonly giant: "Gigante";
    readonly humanoid: "Humanoide";
    readonly monstrosity: "Monstruosidade";
    readonly ooze: "Limo";
    readonly plant: "Planta";
    readonly undead: "Morto-vivo";
};
export declare const MOVEMENT: {
    readonly walk: "Caminhar";
    readonly burrow: "Escavar";
    readonly climb: "Escalar";
    readonly fly: "Voar";
    readonly jump: "Saltar";
    readonly swim: "Nadar";
};
export declare const SUMMON_MODE: {
    readonly direct: "Criatura específica";
    readonly cr: "Nível de desafio";
};
export declare const TRANSFORM_MODE: {
    readonly form: "Forma por efeito";
    readonly direct: "Criatura específica";
    readonly cr: "Nível de desafio";
};
export declare const DISTANCE_UNITS: {
    readonly ft: "ft";
    readonly mi: "mi";
    readonly m: "m";
    readonly km: "km";
};
export declare const SUMMON_BONUSES: {
    readonly ac: "CA";
    readonly hd: "Dados de vida";
    readonly hp: "PV";
    readonly attackDamage: "Dano de ataque";
    readonly saveDamage: "Dano de salvaguarda";
    readonly healing: "Cura";
};
export declare const isSpecialKind: (type: string) => type is Special["kind"];
/** Validate only the supported declaration shape. No actor/spell lookup or formula evaluation. */
export declare function validSpecialConfiguration(value: Special | undefined, type: string): boolean;
export declare function emptySpecial(type: Special['kind']): Special;
export declare function specialConfigurationLabels(value: Special | undefined): string[];

import type { TidyActivityRollConfiguration as Roll } from '../../host-api';
export declare const ABILITIES: {
    readonly str: "Força";
    readonly dex: "Destreza";
    readonly con: "Constituição";
    readonly int: "Inteligência";
    readonly wis: "Sabedoria";
    readonly cha: "Carisma";
    readonly hon: "Honra";
    readonly san: "Sanidade";
};
export declare const ATTACK_TYPE: {
    readonly melee: "Corpo a corpo";
    readonly ranged: "À distância";
};
export declare const ATTACK_CLASS: {
    readonly weapon: "Arma";
    readonly spell: "Magia";
    readonly unarmed: "Desarmado";
};
export declare const DAMAGE: {
    readonly acid: "Ácido";
    readonly bludgeoning: "Contundente";
    readonly cold: "Frio";
    readonly fire: "Fogo";
    readonly force: "Energia";
    readonly lightning: "Elétrico";
    readonly necrotic: "Necrótico";
    readonly piercing: "Perfurante";
    readonly poison: "Veneno";
    readonly psychic: "Psíquico";
    readonly radiant: "Radiante";
    readonly slashing: "Cortante";
    readonly thunder: "Trovejante";
};
export declare const HEALING: {
    readonly healing: "Cura";
    readonly temphp: "PV temporários";
    readonly maximum: "PV máximos";
};
export declare const ON_SAVE: {
    readonly none: "Nenhum dano";
    readonly half: "Metade do dano";
    readonly full: "Dano integral";
};
export declare const DC_CALCULATION: {
    readonly str: "Força";
    readonly dex: "Destreza";
    readonly con: "Constituição";
    readonly int: "Inteligência";
    readonly wis: "Sabedoria";
    readonly cha: "Carisma";
    readonly hon: "Honra";
    readonly san: "Sanidade";
    readonly custom: "Fórmula personalizada";
    readonly spellcasting: "Conjuração";
};
export declare const SKILLS: {
    readonly acr: "Acrobacia";
    readonly ani: "Lidar com animais";
    readonly arc: "Arcanismo";
    readonly ath: "Atletismo";
    readonly dec: "Enganação";
    readonly his: "História";
    readonly ins: "Intuição";
    readonly itm: "Intimidação";
    readonly inv: "Investigação";
    readonly med: "Medicina";
    readonly nat: "Natureza";
    readonly prc: "Percepção";
    readonly prf: "Atuação";
    readonly per: "Persuasão";
    readonly rel: "Religião";
    readonly slt: "Prestidigitação";
    readonly ste: "Furtividade";
    readonly sur: "Sobrevivência";
};
export declare const PART_SCALING: {
    readonly whole: "Integral";
    readonly half: "Metade";
};
export declare const DIE_STEPS: readonly [4, 6, 8, 10, 12, 20, 100];
export declare const isRollKind: (type: string) => type is Roll["kind"];
/** Validate declaration structure only, not the formula language or rules. */
export declare function validRollConfiguration(roll: Roll | undefined, type: string): boolean;
export declare function emptyRoll(type: Roll['kind']): Roll;
export declare function rollConfigurationLabels(roll: Roll | undefined): string[];

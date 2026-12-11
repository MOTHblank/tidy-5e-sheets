import type { TidyEffectConfiguration as Config, TidyItemEffect, TidyItemSheetData } from '../../host-api';
export declare const EFFECT_KINDS: {
    readonly base: "Base";
    readonly enchantment: "Encantamento";
    readonly condition: "Condição";
};
export declare const validEffectIds: (values: readonly string[] | undefined) => boolean;
/** Filter documents are stored as opaque JSON objects. Never evaluate or merge them. */
export declare function validEffectFilter(value: string | undefined): boolean;
export declare function validEffectConfiguration(config: Config | undefined): boolean;
export declare function effectActivityLinked(item: TidyItemSheetData, id: string): boolean;
export declare function effectReferenced(item: TidyItemSheetData, id: string): boolean;
export declare function currentEffect(item: TidyItemSheetData, expected: TidyItemEffect): TidyItemEffect | undefined;
/** All definition mutations are checked against the latest item snapshot. */
export declare function saveEffect(item: TidyItemSheetData, before: TidyItemEffect | undefined, next: TidyItemEffect, unlocked: boolean): TidyItemEffect[] | undefined;
export declare function changeEffect(item: TidyItemSheetData, expected: TidyItemEffect, action: 'toggle' | 'delete' | 'duplicate', unlocked: boolean, newId?: string): TidyItemEffect[] | undefined;
export declare function effectDurationLabel(config: Config | undefined): string | undefined;

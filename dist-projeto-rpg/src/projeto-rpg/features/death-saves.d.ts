import type { DeathSaves, TableView } from '../host-api';
/** Match the Host's linked-token combat lookup, not merely an open initiative tracker. */
export declare function characterInCombat(state: TableView['state'], characterId: string): boolean;
export declare function deathSaveTrayState(hp: {
    value: number;
    max: number;
}, death: DeathSaves, inCombat: boolean, canEdit: boolean): {
    label: string;
    hint: string;
    canRoll: boolean;
    dying: boolean;
};
export interface DeathTrayPreference {
    actorId: string;
    automatic: boolean;
    visible: boolean;
}
/** An automatic opening is a new default, not a permanent override of the toggle. */
export declare function deathTrayPreference(previous: DeathTrayPreference | null, actorId: string, automatic: boolean): DeathTrayPreference;

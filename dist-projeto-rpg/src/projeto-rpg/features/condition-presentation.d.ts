import type { ConditionState } from '../host-api';
type Immunity = {
    condition: string;
    sources?: readonly {
        name: string;
    }[];
};
type TokenNames = Readonly<Record<string, {
    name: string;
}>>;
/** Only use explicit host state. Do not infer derived condition implications
 * or remove pre-existing conditions when immunity changes. */
export declare function conditionPresentation(id: string, conditions: ConditionState, immunities: readonly Immunity[], tokens: TokenNames): {
    active: boolean;
    immune: boolean;
    immunityLabel: string | undefined;
    duration: string | undefined;
    subtitle: string;
};
/** The host allows the GM to override immunity, but owners may only remove
 * an existing condition or lower exhaustion when immune. */
export declare function canChangeCondition(state: {
    immune: boolean;
}, permissions: {
    canEdit: boolean;
    isGm: boolean;
}, change: 'add' | 'remove'): boolean;
export {};

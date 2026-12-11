import type { TidyCharacterContext } from '../types';
import { type HpField } from '../features/hp-draft';
declare const FIELD_ACTIONS: {
    readonly value: "applyHpValue";
    readonly temp: "applyTempHp";
    readonly max: "applyMaxHp";
};
type HitPointsContext = Pick<TidyCharacterContext, 'hp' | 'canEdit' | 'isGm' | 'unlocked' | 'setErrorBanner'> & {
    actions: Pick<TidyCharacterContext['actions'], typeof FIELD_ACTIONS[HpField]>;
};
export declare function CharacterHitPoints({ ctx }: {
    ctx: HitPointsContext;
}): import("react").JSX.Element;
export {};

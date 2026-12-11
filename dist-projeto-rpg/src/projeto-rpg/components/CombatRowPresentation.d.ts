import type { WeaponAttack } from '../host-api';
export declare const CASTING_TIMES: {
    readonly action: {
        readonly label: "Ação";
        readonly abbr: "A";
    };
    readonly bonus: {
        readonly label: "Ação bônus";
        readonly abbr: "AB";
    };
    readonly reaction: {
        readonly label: "Reação";
        readonly abbr: "R";
    };
};
/** Like native ItemTimeColumn, show the type in the column without losing the trigger. */
export declare function SpellCastingTimeCell({ time, compact }: {
    time?: string;
    compact?: boolean;
}): import("react").JSX.Element;
export declare function SpellComponentsCell({ value, concentration, ritual, materials }: {
    value: string;
    concentration?: boolean;
    ritual?: boolean;
    materials?: string;
}): import("react").JSX.Element;
export declare function attackDamageParts(attack: WeaponAttack): {
    formula: string;
    type: string;
}[];
/** Keep damage rows short as native ItemDamageFormulasColumn does. The separate
 * expand control reveals the entire profile without triggering a roll. */
export declare function AttackDamageCell({ parts, onInspect, onExpand }: {
    parts: ReturnType<typeof attackDamageParts>;
    onInspect: () => void;
    onExpand: () => void;
}): import("react").JSX.Element;

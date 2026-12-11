/**
 * 1-to-1 React ports of all 10 specialized Quadrone tooltip components from `src/tooltips/*.svelte`.
 */
export declare function AttunementSummaryTooltip({ attunedItems, max, used, }: {
    attunedItems: readonly {
        id: string;
        name: string;
    }[];
    max: number;
    used?: number;
}): import("react").JSX.Element;
export declare function ContainerCapacityTooltip({ value, max, units, capacityType, itemCount, unknownItems, coinWeight, }: {
    value: number;
    max: number;
    units: string;
    capacityType?: 'weight' | 'items';
    itemCount?: number;
    unknownItems?: number;
    coinWeight?: number;
}): import("react").JSX.Element;
export declare function GroupAbilityTooltip({ abilityLabel, members, }: {
    abilityLabel: string;
    members: readonly {
        id: string;
        name: string;
        score?: number;
        mod?: number;
        save?: number;
        proficient?: boolean;
        image?: string | null;
    }[];
}): import("react").JSX.Element;
export declare function GroupMemberHpTooltip({ members, }: {
    members: readonly {
        id: string;
        name: string;
        value: number;
        max: number;
        temp?: number;
    }[];
}): import("react").JSX.Element;
export declare function GroupSkillTooltip({ skillLabel, members, }: {
    skillLabel: string;
    members: readonly {
        id: string;
        name: string;
        total?: number;
        passive?: number;
        proficient?: boolean;
        image?: string | null;
    }[];
}): import("react").JSX.Element;
export declare function GroupToolTooltip({ toolLabel, members }: {
    toolLabel: string;
    members: readonly {
        id: string;
        name: string;
        image?: string | null;
        level?: string;
        modifier?: number;
    }[];
}): import("react").JSX.Element;
export declare function GroupTraitTooltip({ traitLabel, members }: {
    traitLabel: string;
    members: readonly {
        id: string;
        name: string;
        image?: string | null;
        value?: string;
        units?: string;
    }[];
}): import("react").JSX.Element;
export declare function ListItemsTooltip({ title, items, }: {
    title: string;
    items: readonly {
        id: string;
        name: string;
        detail?: string;
    }[];
}): import("react").JSX.Element;
export declare function OccupantSummaryTooltip({ title, occupants, capacity, }: {
    title: string;
    occupants: readonly {
        id: string;
        name: string;
        role?: string;
    }[];
    capacity?: number;
}): import("react").JSX.Element;
export declare function WeightDistributionTooltip({ entries, units, total, partial, notices, }: {
    entries: readonly {
        id: string;
        name: string;
        weight: number;
        max?: number;
        icon?: string;
    }[];
    units?: string;
    total?: number;
    partial?: boolean;
    notices?: readonly string[];
}): import("react").JSX.Element;

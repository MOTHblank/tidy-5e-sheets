import type { TidyCharacterContext, TidyTabId } from '../types';
export interface TraitPill {
    label: string;
    key?: string;
    value?: number | string;
    sign?: string;
    units?: string;
    title?: string;
    onClick?: () => void;
}
type EditorTab = Extract<TidyTabId, 'features' | 'effects'>;
export declare function traitEditor(ctx: TidyCharacterContext, preferAdjustments: boolean): EditorTab | undefined;
/** Native ActorTraitPills hierarchy; source titles and attribution actions are
 * optional host data. No Foundry document reference or aggregate warnings
 * are synthesized from a source name alone. */
export declare function ActorTraitPills({ entries, pillClass }: {
    entries: readonly TraitPill[];
    pillClass?: string;
}): import("react").JSX.Element;
/** ActorTraitConfigurableListEntry.svelte: label-side configuration in the
 * sidebar and end-side configuration on Attributes. A supported host editor
 * is required before empty editable groups or configuration buttons appear. */
export declare function ActorTraitListEntry({ ctx, label, icon, entries, pillClass, traitClass, configButtonLocation, config, trait, preferAdjustments, visible, onConfigure }: {
    /** Omit for read-only NPC and other statblock rows. */
    ctx?: TidyCharacterContext;
    label: string;
    icon: string;
    entries: readonly TraitPill[];
    pillClass?: string;
    traitClass?: string;
    configButtonLocation: 'label' | 'end';
    config?: string;
    trait?: string;
    preferAdjustments?: boolean;
    visible?: boolean;
    onConfigure?: () => void;
}): import("react").JSX.Element | null;
export {};

import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyItemActivity, TidyItemSheetData } from '../host-api';
import type { EmbeddedThemeParent } from '../theme/types';
import { type TidyItemDefinitionCommit } from './item-definition-save';
export interface TidyItemSheetProps {
    /** Explicit Host-confirmed parent for embedded appearance. */
    themeParent?: EmbeddedThemeParent;
    item: TidyItemSheetData;
    canEdit?: boolean;
    onChange?: (patch: Partial<TidyItemSheetData>) => void;
    /** Optional authoritative draft/save mode. Takes precedence over onChange. */
    definitionCommit?: TidyItemDefinitionCommit;
    /** Host-owned instance controls; the definition can remain read-only. */
    instancePanel?: ReactNode;
    /** Native progression controls, separate from editable compendium definitions. */
    advancementPanel?: ReactNode;
    initialTab?: 'description' | 'advancement';
    onUseActivity?: (activityId: string) => void;
    /** Optional row-level host controls (targets, resource costs, rolls). Independent of definition editing. */
    renderActivityControls?: (activity: TidyItemActivity) => ReactNode;
    /** Edit local organization without granting permission to mutate a compendium definition. */
    referenceEditor?: {
        controls: ReactNode;
        onExit: () => void;
    } | undefined;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * Unified React port of `Tidy5eItemSheetQuadrone`, covering all 13 Quadrone item subtypes
 * (`background`, `class`, `consumable`, `equipment`, `facility`, `feat`, `loot`, `renown`,
 * `species`, `spell`, `subclass`, `tool`, `weapon`).
 */
export declare function TidyItemSheet(props: TidyItemSheetProps): import("react").JSX.Element;

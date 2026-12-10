import { type BiographyEdit, type BiographyField, type CharacterBiography } from './host-api';
import type { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import type { TidyBiographyStub } from './types';
export declare const biographyLimit: (field: BiographyField) => number;
export declare function normalizeBiography(value: unknown): TidyBiographyStub;
export declare function biographyConflicts(edits: readonly BiographyEdit[], host: CharacterBiography): BiographyField[];
export interface BiographyEditor {
    supported: boolean;
    values: TidyBiographyStub;
    dirty: boolean;
    busy: boolean;
    conflicts: BiographyField[];
    error: string | null;
    hasLegacy: boolean;
    change: (field: BiographyField, value: string) => void;
    importLegacy: () => void;
    discard: () => void;
    rebase: () => void;
    save: () => Promise<void>;
}
/** Keep edits above the tab lifecycle, and retain a separately scoped unsaved draft. */
export declare function useBiographyEditor(key: string, characterId: string, host: CharacterBiography | undefined, legacy: TidyBiographyStub, canEdit: boolean, adapter: FoundryBridgeAdapter, target?: 'character' | 'npc'): BiographyEditor;

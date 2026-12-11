import type { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import type { CharacterSheetView, ProjetoRpgDerivedSheet, Roller, SessionCharacter, TableView } from './host-api';
import type { ModifierParts, PortraitShape, TidyAbilityEntry, TidyBiographyStub, TidyClassSubtitleEntry, TidySheetActions, TidySkillEntry, TidySpeedSenseEntry } from './types';
export declare function splitModifier(value: number): ModifierParts;
export declare const EMPTY_BIO_STUB: TidyBiographyStub;
/** Prefer the character artwork unless Token mode requests the linked map
 * artwork. A character window does not identify a specific placed token, so
 * only use a single distinct image from the current map (or, when not on that
 * map, the visible linked tokens). Never guess between different token images. */
export declare function resolveCharacterPortrait(view: TableView, characterId: string, shape?: PortraitShape): string | null;
export declare function buildAbilities(sheet: ProjetoRpgDerivedSheet): TidyAbilityEntry[];
export declare function buildSkills(sheet: ProjetoRpgDerivedSheet): TidySkillEntry[];
export declare function buildSpeeds(sheet: ProjetoRpgDerivedSheet): TidySpeedSenseEntry[];
export declare function buildSenses(sheet: ProjetoRpgDerivedSheet): TidySpeedSenseEntry[];
export declare function buildSubtitleClasses(sheet: ProjetoRpgDerivedSheet, names: Record<string, string>): TidyClassSubtitleEntry[];
export declare function computeHitDiceSummary(sheet: ProjetoRpgDerivedSheet, character: SessionCharacter): {
    current: number;
    max: number;
    pct: number;
};
export declare function computeHpSummary(sheet: ProjetoRpgDerivedSheet, character: SessionCharacter): {
    value: number;
    max: number;
    temp: number;
    pct: number;
};
export declare function resolveHeaderMetadata(sheetView: CharacterSheetView, sheet: ProjetoRpgDerivedSheet): {
    speciesName: string | null;
    backgroundName: string | null;
    sizeLabel: string | null;
};
/**
 * Default standalone `Roller` backed by `FoundryBridgeAdapter` when a host does not
 * supply a custom `useRoller` hook (e.g. with advantage/target/rider toolbar state).
 */
export declare function createDefaultRoller(characterId: string, adapter: FoundryBridgeAdapter, onError: (msg: string | null) => void): Roller;
export declare function createTidyActions(params: {
    character: SessionCharacter;
    sheet: ProjetoRpgDerivedSheet;
    adapter: FoundryBridgeAdapter;
    roller: Roller | undefined;
    onError: (msg: string | null) => void;
}): TidySheetActions;

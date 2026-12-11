import type { ChoiceOption } from '../applications/ChoiceDialogs';
import type { ThemeSettings, WorldThemeSetting, WorldThemesSetting } from './types';
/** A bundle can contain duplicate source IDs. Each file entry is an independent choice. */
export declare function parseSheetThemeChoices(raw: string, filename: string): ChoiceOption<WorldThemeSetting>[];
/** Caller supplies the current campaign/player theme library. */
export declare function sheetThemePresetChoices(themes: WorldThemesSetting): ChoiceOption<WorldThemeSetting>[];
/** Export only explicit sheet overrides; no world defaults, filters or document identity. */
export declare function makeSheetThemeExport(name: string, draft: Partial<ThemeSettings>, id: string): WorldThemeSetting;

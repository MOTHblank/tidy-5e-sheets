import type { ThemeData, ThemeSettings, WorldThemeSetting } from './types';
/**
 * Foundry-free 1-to-1 port of `ThemeImportService`.
 * Supports `.tidy5e-theme` v1 (legacy CSS variable map), v2, v3, and `.tidy5e-themes` bundles.
 */
export declare class ThemeImportService {
    static readonly MIN_SUPPORTED_THEME_VERSION = 1;
    static readonly CURRENT_THEME_VERSION = 3;
    static parseThemeJson(jsonText: string, fallbackName?: string): WorldThemeSetting | undefined;
    static parseBundleJson(jsonText: string): WorldThemeSetting[];
    static mapThemeData(data: ThemeData, fallbackName?: string): WorldThemeSetting | undefined;
    static serializeTheme(data: WorldThemeSetting | ThemeSettings): string;
    static serializeBundle(themes: readonly WorldThemeSetting[]): string;
    static importFromFile(file: File): Promise<WorldThemeSetting | undefined>;
    static importBundleFromFile(file: File): Promise<WorldThemeSetting[]>;
    static downloadTheme(data: WorldThemeSetting | ThemeSettings, fileBase?: string): void;
    static downloadBundle(themes: readonly WorldThemeSetting[], fileBase?: string): void;
}

import type { PortraitShape } from '../types';
import type { ThemeDocumentTarget, ThemeSettings, ThemeSettingsConfigurationOptions, WorldThemeSetting, WorldThemesSetting } from './types';
type ThemeListener = (docId?: string) => void;
/**
 * Foundry-free 1-to-1 port of Tidy 5e's Theme 3.0 runtime engine (`src/theme/theme.ts`).
 *
 * Manages:
 * - World themes & per-sheet theme overrides (persisted in localStorage or host storage)
 * - Live `<style id="tidy5e-sheets-quadrone-theme-settings">` stylesheet injection
 * - Rarity & spellcasting CSS variable mappings
 * - External/detached stylesheet synchronization
 */
export declare class TidyThemeEngine {
    static readonly DEFAULT_ACCENT_COLOR = "rgb(116, 27, 43)";
    static readonly DEFAULT_PORTRAIT_SHAPE: PortraitShape;
    static readonly TAG_ID = "tidy5e-sheets-quadrone-theme-settings";
    private static _instance;
    private readonly listeners;
    private readonly externalStylesheets;
    private readonly declarationsByScope;
    private initialized;
    static getInstance(): TidyThemeEngine;
    static getDefaultThemeSettings(alternateDefaults?: Partial<ThemeSettings>): ThemeSettings;
    static getActorPortraitShapes(): readonly PortraitShape[];
    ensureInitialized(): void;
    getWorldThemes(): WorldThemesSetting;
    saveWorldThemes(themes: WorldThemesSetting): void;
    upsertWorldTheme(theme: WorldThemeSetting): void;
    removeWorldTheme(themeId: string): void;
    getWorldTheme(doc?: ThemeDocumentTarget): ThemeSettings;
    getRawSheetThemeSettings(docId: string): Partial<ThemeSettings>;
    saveSheetThemeSettings(doc: ThemeDocumentTarget, settings: Partial<ThemeSettings>): void;
    clearSheetThemeSettings(doc: ThemeDocumentTarget): void;
    getSheetThemeSettings(options?: ThemeSettingsConfigurationOptions): ThemeSettings;
    applyWorldTheme(): void;
    applySheetTheme(options: ThemeSettingsConfigurationOptions): void;
    buildCssText(): string;
    private flushStylesheet;
    subscribeStylesheet(stylesheet: CSSStyleSheet): void;
    unsubscribeStylesheet(stylesheet: CSSStyleSheet): void;
    subscribe(listener: ThemeListener): () => void;
    private notify;
}
export declare const tidyThemeEngine: TidyThemeEngine;
/**
 * React hook that initializes Theme 3.0, applies per-document CSS custom properties,
 * and re-renders when world or per-sheet theme settings change.
 */
export declare function useTidyTheme(doc?: ThemeDocumentTarget): ThemeSettings;
export {};

import type { ThemeDocumentTarget, ThemeQuadroneStyleDeclaration, ThemeQuadroneStyleRule, ThemeSettings, ThemeSettingsConfigurationOptions } from './types';
export declare const TIDY_CSS_VARIABLES: {
    readonly themeColor: "--t5e-theme-color-default";
    readonly themeColorHighlight: "--t5e-theme-color-highlight";
    readonly themeHeaderColor: "--t5e-theme-color-header";
    readonly themeForeground: "--t5e-theme-color-foreground";
    readonly themeForegroundDiminished: "--t5e-theme-color-foreground-diminished";
    readonly themeForegroundDisabled: "--t5e-theme-color-foreground-disabled";
    readonly themeForegroundDarker: "--t5e-theme-color-foreground-darker";
    readonly themeForegroundDarkerDiminished: "--t5e-theme-color-foreground-darker-diminished";
    readonly themeForegroundDarkerDisabled: "--t5e-theme-color-foreground-darker-disabled";
    readonly textGold: "--t5e-color-text-gold";
    readonly textGoldEmphasis: "--t5e-color-text-gold-emphasis";
};
export declare class ThemeStylesProvider {
    static readonly worldSettingIdentifierKey = "--tidy5e-sheet-world-setting";
    static sheetSettingIdentifierKey(doc: ThemeDocumentTarget, idOverride?: string): string;
    static themeSettingIdentifierValue(settingName: string): string;
    static create(settings: ThemeSettings, options?: ThemeSettingsConfigurationOptions): ThemeQuadroneStyleDeclaration[];
    static getAccentColorDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getHeaderBackgroundColorDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getActorHeaderBackgroundDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getItemSidebarBackgroundDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getHeaderColorDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getRarityColorsDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getSpellPreparationMethodDeclarations(selectorPrefix: string, settings: ThemeSettings, doc: ThemeDocumentTarget | undefined, idOverride?: string): ThemeQuadroneStyleDeclaration[];
    static getDeclarationKeyRule(settingName: string, doc?: ThemeDocumentTarget, idOverride?: string): ThemeQuadroneStyleRule;
    private static getSelectorPrefix;
}

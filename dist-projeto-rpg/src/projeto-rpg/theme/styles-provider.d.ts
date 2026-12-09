import type { ThemeDocumentTarget, ThemeQuadroneStyleDeclaration, ThemeQuadroneStyleRule, ThemeSettings, ThemeSettingsConfigurationOptions } from './types';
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

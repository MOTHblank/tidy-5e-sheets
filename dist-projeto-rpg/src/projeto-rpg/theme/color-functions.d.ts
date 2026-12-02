export declare const TEXT_COLOR_LIGHT = "#ffffff";
export declare const TEXT_COLOR_DARK = "#000000";
export declare const THEME_CLASS_LIGHT = "theme-light";
export declare const THEME_CLASS_DARK = "theme-dark";
export type ThemeVariant = typeof THEME_CLASS_LIGHT | typeof THEME_CLASS_DARK;
export declare const BASE_THEME_FOREGROUNDS: {
    readonly foreground: "rgb(255, 255, 255)";
    readonly foregroundDiminished: "rgb(178, 178, 178)";
    readonly foregroundDisabled: "rgb(122, 122, 122)";
    readonly foregroundDarker: "rgb(255, 255, 255)";
    readonly foregroundDarkerDiminished: "rgb(178, 178, 178)";
    readonly foregroundDarkerDisabled: "rgb(122, 122, 122)";
};
export declare const BASE_CARD_COLOR: Record<ThemeVariant, string>;
export declare function deriveDarkerAccent(accent: string): string;
export type ContrastResult = {
    backgroundColor: string;
    wasBackgroundColorAdjusted: boolean;
    themeClass: ThemeVariant;
    foregroundColor: string;
    wasForegroundColorAdjusted: boolean;
    contrastLc: number;
    passesContrast: boolean;
};
export type ContrastLevel = 'body-high-contrast' | 'body' | 'large' | 'headline' | 'minimum';
export type ContrastOptions = {
    level?: ContrastLevel;
    adjustBackgroundColor?: boolean;
    adjustForegroundColor?: boolean;
};
export declare function getColorWithContrast(backgroundColor: string, foregroundColor?: string, options?: ContrastOptions): ContrastResult;
export declare function getForegroundAtContrast(backgroundColor: string, foregroundColor: string, targetLevel: ContrastLevel, preserveChroma?: boolean): string;
export declare function checkContrastBoth(backgroundColor: string, darkTextColor?: string, lightTextColor?: string, options?: Pick<ContrastOptions, 'level'>): {
    passesWithLightText: boolean;
    passesWithDarkText: boolean;
    contrastWithLight: number;
    contrastWithDark: number;
    minRequired: number;
};

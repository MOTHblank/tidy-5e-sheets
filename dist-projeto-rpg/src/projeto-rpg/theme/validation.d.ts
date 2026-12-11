import type { ThemeSettings, WorldThemeSetting } from './types';
export declare function isThemeRecord(value: unknown): value is Record<string, unknown>;
export declare function validateThemeSettings(value: unknown): Partial<ThemeSettings>;
export declare function validateWorldTheme(value: unknown, base: WorldThemeSetting): WorldThemeSetting;

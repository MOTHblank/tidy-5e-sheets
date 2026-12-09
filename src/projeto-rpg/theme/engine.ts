import { useEffect, useState } from 'react';
import type { PortraitShape } from '../types';
import { ThemeStylesProvider } from './styles-provider';
import { isThemeRecord, validateThemeSettings, validateWorldTheme } from './validation';
import type {
  ThemeDocumentTarget,
  ThemeQuadroneStyleDeclaration,
  ThemeSettings,
  ThemeSettingsConfigurationOptions,
  WorldThemeSetting,
  WorldThemesSetting,
} from './types';

const WORLD_THEMES_STORAGE_KEY = 'tidy5e:projeto-rpg:world-themes';
const SHEET_THEME_PREFIX = 'tidy5e:projeto-rpg:sheet-theme:';

const DEFAULT_ITEM_RARITIES = [
  'common',
  'uncommon',
  'rare',
  'veryrare',
  'legendary',
  'artifact',
] as const;

const DEFAULT_SPELLCASTING_METHODS = [
  'spell',
  'pact',
  'atwill',
  'innate',
  'ritual',
  'always',
] as const;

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
export class TidyThemeEngine {
  static readonly DEFAULT_ACCENT_COLOR = 'rgb(116, 27, 43)';
  static readonly DEFAULT_PORTRAIT_SHAPE: PortraitShape = 'round';
  static readonly TAG_ID = 'tidy5e-sheets-quadrone-theme-settings';

  private static _instance: TidyThemeEngine | undefined;
  private readonly listeners = new Set<ThemeListener>();
  private readonly externalStylesheets = new Set<CSSStyleSheet>();
  private readonly declarationsByScope = new Map<string, ThemeQuadroneStyleDeclaration[]>();
  private initialized = false;

  static getInstance(): TidyThemeEngine {
    TidyThemeEngine._instance ??= new TidyThemeEngine();
    return TidyThemeEngine._instance;
  }

  static getDefaultThemeSettings(
    alternateDefaults: Partial<ThemeSettings> = {},
  ): ThemeSettings {
    return {
      accentColor: TidyThemeEngine.DEFAULT_ACCENT_COLOR,
      useBasicTheme: false,
      useHeaderBackground: true,
      headerColor: '',
      actorHeaderBackground: '',
      headerBackgroundColor: '',
      itemSidebarBackground: '',
      portraitShape: undefined,
      rarityColors: {},
      spellPreparationMethodColors: {},
      ...alternateDefaults,
    };
  }

  static getActorPortraitShapes(): readonly PortraitShape[] {
    return ['round', 'transparent', 'square', 'token'];
  }

  ensureInitialized(): void {
    if (this.initialized) return;
    this.initialized = true;
    this.applyWorldTheme();
  }

  // --- World Themes Persistence ---

  getWorldThemes(): WorldThemesSetting {
    try {
      const raw = globalThis.localStorage?.getItem(WORLD_THEMES_STORAGE_KEY);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      if (!isThemeRecord(parsed)) return {};
      return Object.fromEntries(Object.entries(parsed)
        .filter(([, value]) => isThemeRecord(value))
        .map(([id, value]) => [id, validateWorldTheme(value, {
          id, name: '', isWorldDefault: false, sort: 0, settings: {}, filterMode: 'basic',
        })]));
    } catch {
      return {};
    }
  }

  saveWorldThemes(themes: WorldThemesSetting): void {
    try {
      globalThis.localStorage?.setItem(WORLD_THEMES_STORAGE_KEY, JSON.stringify(themes));
    } catch {
      // Ignore storage quota errors
    }
    this.applyWorldTheme();
    this.notify();
  }

  upsertWorldTheme(theme: WorldThemeSetting): void {
    const all = this.getWorldThemes();
    all[theme.id] = theme;
    this.saveWorldThemes(all);
  }

  removeWorldTheme(themeId: string): void {
    const all = this.getWorldThemes();
    delete all[themeId];
    this.saveWorldThemes(all);
  }

  getWorldTheme(doc?: ThemeDocumentTarget): ThemeSettings {
    const themes = Object.values(this.getWorldThemes()).sort((a, b) => a.sort - b.sort);
    const defaultEntry = themes.find((t) => t.isWorldDefault);
    const worldDefault = TidyThemeEngine.getDefaultThemeSettings(defaultEntry?.settings);

    if (!doc) return worldDefault;

    for (const entry of themes) {
      if (entry.isWorldDefault) continue;
      if (
        entry.documentNames &&
        entry.documentNames.length > 0 &&
        doc.documentName &&
        !entry.documentNames.includes(doc.documentName)
      ) {
        continue;
      }
      if (entry.types && entry.types.length > 0 && doc.type && !entry.types.includes(doc.type)) {
        continue;
      }
      return mergeThemeSettings(worldDefault, entry.settings);
    }

    return worldDefault;
  }

  // --- Per-Sheet Theme Persistence ---

  getRawSheetThemeSettings(docId: string): Partial<ThemeSettings> {
    try {
      const raw = globalThis.localStorage?.getItem(`${SHEET_THEME_PREFIX}${docId}`);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      return validateThemeSettings(parsed);
    } catch {
      return {};
    }
  }

  saveSheetThemeSettings(doc: ThemeDocumentTarget, settings: Partial<ThemeSettings>): void {
    try {
      globalThis.localStorage?.setItem(`${SHEET_THEME_PREFIX}${doc.id}`, JSON.stringify(validateThemeSettings(settings)));
    } catch {
      // Ignore storage quota errors
    }
    this.applySheetTheme({ doc });
    this.notify(doc.id);
  }

  clearSheetThemeSettings(doc: ThemeDocumentTarget): void {
    try {
      globalThis.localStorage?.removeItem(`${SHEET_THEME_PREFIX}${doc.id}`);
    } catch {
      // Ignore
    }
    this.declarationsByScope.delete(doc.id);
    this.flushStylesheet();
    this.notify(doc.id);
  }

  getSheetThemeSettings(options: ThemeSettingsConfigurationOptions = {}): ThemeSettings {
    const applyWorld = options.applyWorldThemeSetting ?? true;
    let base = applyWorld
      ? this.getWorldTheme(options.doc)
      : TidyThemeEngine.getDefaultThemeSettings(options.alternateDefaults);

    if (options.doc?.parentId) {
      const parentRaw = this.getRawSheetThemeSettings(options.doc.parentId);
      base = mergeThemeSettings(base, parentRaw);
    }

    const sheetRaw = options.settingsOverride ?? (options.doc ? this.getRawSheetThemeSettings(options.doc.id) : {});
    return mergeThemeSettings(base, validateThemeSettings(sheetRaw));
  }

  // --- Stylesheet Rendering ---

  applyWorldTheme(): void {
    const settings = this.getWorldTheme();
    const declarations = ThemeStylesProvider.create(settings, {});
    this.declarationsByScope.set('__world__', declarations);
    this.flushStylesheet();
  }

  applySheetTheme(options: ThemeSettingsConfigurationOptions): void {
    const settings = this.getSheetThemeSettings(options);
    const declarations = ThemeStylesProvider.create(settings, options);
    const key = options.idOverride ?? options.doc?.id ?? '__world__';
    this.declarationsByScope.set(key, declarations);
    this.flushStylesheet();
  }

  buildCssText(): string {
    const lines: string[] = [];

    for (const rarity of DEFAULT_ITEM_RARITIES) {
      lines.push(`.tidy5e-sheet .rarity.${rarity} { --t5e-item-color: var(--t5e-color-rarity-${rarity}); }`);
    }
    for (const method of DEFAULT_SPELLCASTING_METHODS) {
      lines.push(
        `.tidy5e-sheet .method-${method} { --t5e-method-color: var(--t5e-color-spellcasting-${method}); }`,
      );
    }

    for (const declarations of this.declarationsByScope.values()) {
      for (const decl of declarations) {
        const body = decl.ruleset.map((r) => `${r.property}: ${r.value}`).join('; ');
        lines.push(`${decl.selector} { ${body}; }`);
      }
    }

    return lines.join('\n');
  }

  private flushStylesheet(): void {
    if (typeof document === 'undefined') return;
    const cssText = this.buildCssText();

    let styleTag = document.getElementById(TidyThemeEngine.TAG_ID) as HTMLStyleElement | null;
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = TidyThemeEngine.TAG_ID;
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = cssText;

    for (const sheet of this.externalStylesheets) {
      sheet.replaceSync(cssText);
    }
  }

  subscribeStylesheet(stylesheet: CSSStyleSheet): void {
    stylesheet.replaceSync(this.buildCssText());
    this.externalStylesheets.add(stylesheet);
  }

  unsubscribeStylesheet(stylesheet: CSSStyleSheet): void {
    this.externalStylesheets.delete(stylesheet);
  }

  subscribe(listener: ThemeListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(docId?: string): void {
    for (const listener of this.listeners) {
      listener(docId);
    }
  }
}

function mergeThemeSettings(
  base: ThemeSettings,
  override: Partial<ThemeSettings>,
): ThemeSettings {
  const clean: Partial<ThemeSettings> = {};
  for (const [k, v] of Object.entries(override)) {
    if (v !== undefined && v !== '') {
      (clean as Record<string, unknown>)[k] = v;
    }
  }
  return {
    ...base,
    ...clean,
    rarityColors: { ...base.rarityColors, ...(override.rarityColors ?? {}) },
    spellPreparationMethodColors: {
      ...base.spellPreparationMethodColors,
      ...(override.spellPreparationMethodColors ?? {}),
    },
  };
}

export const tidyThemeEngine = TidyThemeEngine.getInstance();

/**
 * React hook that initializes Theme 3.0, applies per-document CSS custom properties,
 * and re-renders when world or per-sheet theme settings change.
 */
export function useTidyTheme(doc?: ThemeDocumentTarget): ThemeSettings {
  const [settings, setSettings] = useState<ThemeSettings>(() => {
    tidyThemeEngine.ensureInitialized();
    return tidyThemeEngine.getSheetThemeSettings({ doc });
  });

  useEffect(() => {
    tidyThemeEngine.ensureInitialized();
    if (doc) {
      tidyThemeEngine.applySheetTheme({ doc });
    }
    setSettings(tidyThemeEngine.getSheetThemeSettings({ doc }));

    return tidyThemeEngine.subscribe((changedDocId) => {
      if (!changedDocId || !doc || changedDocId === doc.id || changedDocId === doc.parentId) {
        if (doc) tidyThemeEngine.applySheetTheme({ doc });
        setSettings(tidyThemeEngine.getSheetThemeSettings({ doc }));
      }
    });
  }, [doc?.id, doc?.documentName, doc?.type, doc?.parentId, doc?.sheetElementId]);

  return settings;
}

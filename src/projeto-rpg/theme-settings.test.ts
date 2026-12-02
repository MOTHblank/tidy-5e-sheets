import { describe, expect, it } from 'vitest';
import { DEFAULT_TIDY_SETTINGS, TidySettingsStore } from './settings/store';
import {
  THEME_CLASS_DARK,
  deriveDarkerAccent,
  getColorWithContrast,
  getForegroundAtContrast,
} from './theme/color-functions';
import { TidyThemeEngine } from './theme/engine';
import { ThemeImportService } from './theme/import-service';
import { ThemeStylesProvider } from './theme/styles-provider';

describe('Theme 3.0 engine (1-to-1 port)', () => {
  it('computes APCA contrast and derives OKLCH darker accent colors', () => {
    const contrast = getColorWithContrast('rgb(116, 27, 43)');
    expect(contrast.themeClass).toBe(THEME_CLASS_DARK);
    expect(contrast.passesContrast).toBe(true);

    const darker = deriveDarkerAccent('#741b2b');
    expect(darker.startsWith('rgb(')).toBe(true);

    const fg = getForegroundAtContrast('#741b2b', '#ffffff', 'body');
    expect(fg.startsWith('rgb(')).toBe(true);
  });

  it('generates full CSS variable declarations for accent, header, rarity, and spellcasting', () => {
    const settings = TidyThemeEngine.getDefaultThemeSettings({
      accentColor: '#3a747e',
      headerBackgroundColor: '#1b2838',
      rarityColors: { legendary: '#ff8000' },
      spellPreparationMethodColors: { pact: '#a335ee' },
    });
    const decls = ThemeStylesProvider.create(settings, {
      doc: { id: 'pc-1', documentName: 'Actor', type: 'character' },
    });

    expect(decls.some((d) => d.selector === '[data-tidy-sheet-id="pc-1"]')).toBe(true);
    const props = decls.flatMap((d) => d.ruleset.map((r) => r.property));
    expect(props).toContain('--t5e-theme-color-default');
    expect(props).toContain('--t5e-theme-color-foreground');
    expect(props).toContain('--t5e-theme-color-header');
    expect(props).toContain('--t5e-color-rarity-legendary');
    expect(props).toContain('--t5e-color-spellcasting-pact');
  });

  it('imports v1, v2, v3, and bundle .tidy5e-theme payloads cleanly', () => {
    const v1 = ThemeImportService.parseThemeJson(
      JSON.stringify({ version: 1, variables: { '--t5e-primary-accent-color': 'rgba(58, 116, 126, 1)' } }),
      'Kiligir',
    );
    expect(v1?.name).toBe('Kiligir');
    expect(v1?.settings.accentColor).toBe('rgba(58, 116, 126, 1)');

    const v3Json = ThemeImportService.serializeTheme({
      id: 'dark-gold',
      name: 'Dark Gold',
      isWorldDefault: true,
      sort: 0,
      filterMode: 'basic',
      settings: { accentColor: '#9f9275' },
    });
    const parsedV3 = ThemeImportService.parseThemeJson(v3Json);
    expect(parsedV3?.id).toBe('dark-gold');
    expect(parsedV3?.settings.accentColor).toBe('#9f9275');

    const bundleJson = ThemeImportService.serializeBundle(parsedV3 ? [parsedV3] : []);
    expect(ThemeImportService.parseBundleJson(bundleJson)).toHaveLength(1);
  });
});

describe('TidySettingsStore (1-to-1 port)', () => {
  it('persists, notifies subscribers, and resets cleanly', () => {
    const backing = new Map<string, string>();
    const storage = {
      getItem: (k: string) => backing.get(k) ?? null,
      setItem: (k: string, v: string) => {
        backing.set(k, v);
      },
    };
    const store = new TidySettingsStore(storage);
    let notifications = 0;
    const unsub = store.subscribe(() => {
      notifications += 1;
    });

    expect(store.get('useContextMenu')).toBe(DEFAULT_TIDY_SETTINGS.useContextMenu);
    store.set('swapAbilityScoreAndBonus', true);
    expect(store.get('swapAbilityScoreAndBonus')).toBe(true);
    expect(notifications).toBe(1);

    const reloaded = new TidySettingsStore(storage);
    expect(reloaded.get('swapAbilityScoreAndBonus')).toBe(true);

    store.reset();
    expect(store.get('swapAbilityScoreAndBonus')).toBe(false);
    unsub();
  });
});

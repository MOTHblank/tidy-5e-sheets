import type { ThemeSettings, WorldThemeSetting } from '../theme/types';
/** No raw CSS or Foundry expressions are evaluated. Validate all overrides
 * before persisting; a blank color inherits the existing palette. */
export declare function validThemeDraft(draft: Partial<ThemeSettings>): boolean;
export declare function ThemeSettingsEditor({ draft, defaults, onChange, showActor, showItem }: {
    draft: Partial<ThemeSettings>;
    defaults: ThemeSettings;
    onChange: (next: Partial<ThemeSettings>) => void;
    showActor?: boolean;
    showItem?: boolean;
}): import("react").JSX.Element;
export declare function WorldThemeEditor({ theme, defaults, onSave, onCancel }: {
    theme: WorldThemeSetting;
    defaults: ThemeSettings;
    onSave: (theme: WorldThemeSetting) => void;
    onCancel: () => void;
}): import("react").JSX.Element;

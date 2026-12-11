import type { TidyTheme } from '../types';
export declare function resolveOverlayTheme(anchor: HTMLElement | null, requested?: TidyTheme): TidyTheme;
/** Move only instance color tokens across the portal boundary, not IDs, images, layout or Host styles. */
export declare function overlayThemeValues(style: Pick<CSSStyleDeclaration, 'length' | 'item' | 'getPropertyValue'>): Map<string, string>;
export declare function watchOverlayTheme(anchor: HTMLElement | null, portal: HTMLElement, requested?: TidyTheme): () => void;

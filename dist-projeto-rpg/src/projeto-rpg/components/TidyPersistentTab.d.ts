import { type ReactNode } from 'react';
/** Also used by host-popup boundaries: they must not reopen from a hidden tab. */
export declare function useTabPanelActive(): boolean;
/** The native tab root is preserved; no extra layout element is introduced. */
export declare function tabPanelAttributes(id: string, active: boolean, classes?: string): {
    className: string;
    'data-tab': string;
    'data-tab-contents-for': string;
    'data-tidy-sheet-part': string;
    role: "tabpanel";
    hidden: boolean;
    inert: boolean;
};
export declare function useTabPanelAttributes(id: string, classes?: string): {
    className: string;
    'data-tab': string;
    'data-tab-contents-for': string;
    'data-tidy-sheet-part': string;
    role: "tabpanel";
    hidden: boolean;
    inert: boolean;
};
/** Tabs that cease to be available are unmounted, including their retained
 * state. The host continues to control which definitions are available. */
export declare function TidyPersistentTab({ active, available, children }: {
    active: boolean;
    available?: boolean;
    children: ReactNode;
}): import("react").JSX.Element | null;

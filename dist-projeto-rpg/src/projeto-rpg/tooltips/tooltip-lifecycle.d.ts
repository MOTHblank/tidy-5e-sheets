/** One pending or visible tooltip per document, matching the upstream manager.
 * A superseded trigger's delayed cleanup must never release its successor.
 */
export declare function createTooltipOwnership(): {
    claim(dismiss: () => void): void;
    release(dismiss: () => void): void;
    owns(dismiss: () => void): boolean;
};
export declare function isTooltipAnchorUsable(anchor: HTMLElement | null): anchor is HTMLElement;

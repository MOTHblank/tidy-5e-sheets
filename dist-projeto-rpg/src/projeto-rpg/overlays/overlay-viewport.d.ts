export interface OverlayViewport {
    left: number;
    top: number;
    width: number;
    height: number;
}
export declare const OVERLAY_GAP = 8;
export declare function overlayViewport(view: Pick<Window, 'visualViewport' | 'innerWidth' | 'innerHeight'>): OverlayViewport;
export declare function overlayAnchorVisible(rect: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>, bounds: OverlayViewport): boolean;
export declare function constrainOverlay(node: HTMLElement, bounds: OverlayViewport, widthLimit?: string): void;
export declare function watchOverlayViewport(view: Window, reposition: () => void): () => void;

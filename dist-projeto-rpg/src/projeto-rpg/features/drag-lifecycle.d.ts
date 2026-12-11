/** Shared native drag cancellation. Drop capture defers cleanup until the
 * synchronous recipient has consumed the payload, even if it stops bubbling. */
export declare function attachDragCancellation(win: EventTarget, doc: EventTarget, hidden: () => boolean, cancel: () => void): () => void;
export declare function cancelTidyDrags(): void;
export declare function subscribeDragCancellation(cancel: () => void): () => void;
/** Crossing descendants is not leaving the drop recipient. */
export declare function staysInDropTarget(target: Node, related: EventTarget | null): boolean;

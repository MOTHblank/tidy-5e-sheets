type EscapeLayer = 'sheet' | 'tooltip' | 'menu';
type Dismiss = () => void;
type GetDismissal = (event: KeyboardEvent) => Dismiss | undefined;
export declare function createEscapeRouter(): {
    register(layer: EscapeLayer, dismissal: GetDismissal): () => void;
    readonly empty: boolean;
    route(event: KeyboardEvent): void;
};
/** Use a bubble listener so editor handlers get first refusal. */
export declare function registerEscapeLayer(view: Window, layer: EscapeLayer, dismissal: GetDismissal): () => void;
export {};

export declare function extensionEnabled(id: string, predicate: ((context: unknown) => boolean) | undefined, context: unknown): boolean;
export declare function invokeExtension(id: string, callback: (context: unknown) => void, context: unknown, onError?: (message: string) => void): void;
export declare function SafeExtension({ id, render, context }: {
    id: string;
    render?: (context: unknown) => unknown;
    context: unknown;
}): import("react").JSX.Element;

import { type ProjetoRpgExtensionLifetime, type ProjetoRpgOnExtensionVisible } from '../extensions/extension-lifetime';
export declare function extensionEnabled(id: string, predicate: ((context: unknown) => boolean) | undefined, context: unknown): boolean;
export declare function invokeExtension(id: string, callback: (context: unknown) => void, context: unknown, onError?: (message: string) => void): void;
interface SafeExtensionProps {
    id: string;
    render?: (context: unknown) => unknown;
    context: unknown;
    onVisible?: ProjetoRpgOnExtensionVisible;
    lifetimeKey?: number;
    surface?: ProjetoRpgExtensionLifetime['surface'];
}
export declare function SafeExtension(props: SafeExtensionProps): import("react").JSX.Element;
export {};

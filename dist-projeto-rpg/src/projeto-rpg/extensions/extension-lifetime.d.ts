export interface ProjetoRpgExtensionLifetime {
    readonly extensionId: string;
    readonly surface: 'tab' | 'content';
    /** Aborted when the surface hides, unmounts, or the registration is replaced. */
    readonly signal: AbortSignal;
}
type Dispose = () => void | Promise<void>;
export type ProjetoRpgOnExtensionVisible = (context: ProjetoRpgExtensionLifetime) => void | Dispose | Promise<void | Dispose>;
export declare function startExtensionLifetime(extensionId: string, surface: ProjetoRpgExtensionLifetime['surface'], onVisible: ProjetoRpgOnExtensionVisible): () => void;
export {};

import { type ReactNode } from 'react';
import { type PersistenceScope } from '../persistence-scope';
import type { TidySettingKey, TidySettingsState, TidySettingsStorage } from './types';
export declare const DEFAULT_TIDY_SETTINGS: TidySettingsState;
type Listener = () => void;
export declare function validatedSettings(value: unknown): Partial<TidySettingsState>;
/**
 * Reactive, Foundry-free 1-to-1 port of Tidy 5e's SettingsProvider (`settings.svelte.ts`).
 * Uses `useSyncExternalStore` for zero-overhead React subscriptions and supports
 * custom storage backends (defaults to `localStorage`).
 */
export declare class TidySettingsStore {
    private static _instance;
    private storage;
    private state;
    private readonly listeners;
    private readonly storageKey;
    readonly scope: PersistenceScope | undefined;
    constructor(storage?: TidySettingsStorage, scope?: PersistenceScope);
    static getInstance(): TidySettingsStore;
    setStorage(storage: TidySettingsStorage): void;
    getSnapshot: () => TidySettingsState;
    get<K extends TidySettingKey>(key: K): TidySettingsState[K];
    set<K extends TidySettingKey>(key: K, value: TidySettingsState[K]): void;
    update(patch: Partial<TidySettingsState>): void;
    reset(): void;
    subscribe: (listener: Listener) => (() => void);
    private load;
    private persist;
    private notify;
}
export declare const tidySettingsStore: TidySettingsStore;
export declare function TidySettingsScope({ scope, children }: {
    scope: PersistenceScope;
    children: ReactNode;
}): import("react").FunctionComponentElement<import("react").ProviderProps<TidySettingsStore>>;
export declare function useTidySettingsStore(): TidySettingsStore;
export declare function useTidySettings(): TidySettingsState;
export declare function useTidySetting<K extends TidySettingKey>(key: K): [TidySettingsState[K], (value: TidySettingsState[K]) => void];
export {};

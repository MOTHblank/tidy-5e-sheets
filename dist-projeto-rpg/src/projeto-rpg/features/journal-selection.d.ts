/** Navigation is restricted to the current authorized, filtered list. */
export declare function journalSelection<T extends {
    id: string;
}>(entries: readonly T[], selectedId: string | null): {
    active: T | undefined;
    previous: T | undefined;
    next: T | undefined;
};

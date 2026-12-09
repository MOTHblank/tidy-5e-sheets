/** Tri-state filter matching Tidy 5e Quadrone filter pills: `null` (inactive), `true` (include), `false` (exclude). */
export type TriStateFilter = boolean | null;
export interface FilterDefinition<T> {
    id: string;
    label: string;
    icon?: string;
    predicate: (item: T) => boolean;
}
export type SortMode = 'manual' | 'alpha-asc' | 'alpha-desc' | 'equipped-first' | 'quantity-desc' | 'level-asc';
export interface SortOption<T> {
    id: SortMode;
    label: string;
    compare: (a: T, b: T) => number;
}
export declare function cycleTriState(current: TriStateFilter): TriStateFilter;
/**
 * Applies search text, tri-state facet filters, and sorting to any sheet item list.
 */
export declare function applyTableFiltersAndSort<T>(params: {
    items: readonly T[];
    search: string;
    getSearchText: (item: T) => string;
    filters: readonly FilterDefinition<T>[];
    filterStates: Readonly<Record<string, TriStateFilter>>;
    sortMode: SortMode;
    sortOptions: readonly SortOption<T>[];
    manualOrder?: readonly string[];
    getId?: (item: T) => string;
}): T[];
/** React hook managing search, tri-state facet filters, and sort mode for a Quadrone table. */
export declare function useTableFilterSort<T>(params: {
    items: readonly T[];
    getSearchText: (item: T) => string;
    filters: readonly FilterDefinition<T>[];
    sortOptions: readonly SortOption<T>[];
    initialSort?: SortMode;
    manualOrder?: readonly string[];
    getId?: (item: T) => string;
}): {
    search: string;
    setSearch: import("react").Dispatch<import("react").SetStateAction<string>>;
    filterStates: Record<string, TriStateFilter>;
    toggleFilter: (filterId: string) => void;
    clearFilters: () => void;
    activeFilterCount: number;
    sortMode: SortMode;
    setSortMode: import("react").Dispatch<import("react").SetStateAction<SortMode>>;
    visibleItems: T[];
};

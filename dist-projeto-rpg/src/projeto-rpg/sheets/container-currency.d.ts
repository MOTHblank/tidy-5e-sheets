import type { Currency } from '../host-api';
export interface ContainerCurrencyDraft {
    key: keyof Currency;
    text: string;
    original: number;
}
/** Merge only the edited denomination into the latest host snapshot. */
export declare function resolveContainerCurrencyEdit(currency: Currency, draft: ContainerCurrencyDraft): Currency | null;

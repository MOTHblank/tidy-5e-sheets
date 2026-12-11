import type { Currency } from '../host-api';
export interface ContainerCurrencyDraft {
    key: keyof Currency;
    text: string;
    original: number;
}
export type CurrencyEditResult = {
    status: 'updated';
    currency: Currency;
} | {
    status: 'unchanged' | 'conflict' | 'invalid';
};
/** Absolute edits require the original denomination to match; relative edits
 * apply to the latest host value. Never convert or transfer currency here. */
export declare function containerCurrencyEditResult(currency: Currency, draft: ContainerCurrencyDraft): CurrencyEditResult;
/** Preserve the existing public helper contract. */
export declare function resolveContainerCurrencyEdit(currency: Currency, draft: ContainerCurrencyDraft): Currency | null;

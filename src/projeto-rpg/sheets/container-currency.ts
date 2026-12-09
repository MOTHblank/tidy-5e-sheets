import type { Currency } from '../host-api';

export interface ContainerCurrencyDraft {
  key: keyof Currency;
  text: string;
  original: number;
}

/** Merge only the edited denomination into the latest host snapshot. */
export function resolveContainerCurrencyEdit(
  currency: Currency,
  draft: ContainerCurrencyDraft,
): Currency | null {
  if (currency[draft.key] !== draft.original || !/^\d*$/.test(draft.text)) return null;
  const value = draft.text === '' ? 0 : Number(draft.text);
  if (!Number.isSafeInteger(value) || value < 0 || value === currency[draft.key]) return null;
  return { ...currency, [draft.key]: value };
}

export type HpField = 'value' | 'temp' | 'max';
/** A passive refresh must not turn an untouched draft into a write. A signed
 * delta operates on the latest value; an absolute draft must not overwrite
 * a concurrent change to the field the user opened. */
export declare function decideHpDraft(field: HpField, opened: number, current: number, raw: string): 'unchanged' | 'conflict' | 'submit';

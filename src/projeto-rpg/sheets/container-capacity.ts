import type { TidyContainerSheetData } from '../host-api';

export type ContainerCapacity = NonNullable<TidyContainerSheetData['capacity']>;
const format = (value: number) => value.toLocaleString('pt-BR', { maximumFractionDigits: 2 });

/** Display the Host's known lower bound, never calculate capacity from rows. */
export function capacityPresentation(capacity: ContainerCapacity) {
  const { value, max } = capacity;
  if (!Number.isFinite(value) || value < 0 || !(max === Infinity || (Number.isFinite(max) && max >= 0))) return undefined;
  const partial = (capacity.unknownItems ?? 0) > 0;
  const percent = max === Infinity ? undefined : max === 0 ? (value > 0 ? 100 : 0) : Math.min(100, Math.round(value / max * 100));
  const severity = value > max ? 'exceeded' : percent === undefined || percent <= 100 / 3 ? 'low' : percent <= 200 / 3 ? 'medium' : 'high';
  const units = capacity.units ?? (capacity.type === 'weight' ? 'lb' : 'itens');
  const current = format(value) + (partial ? '+' : '');
  const maximum = max === Infinity ? '∞' : format(max);
  const note = partial ? 'Peso parcial: há entradas sem peso conhecido.' : undefined;
  return { percent, severity, units, current, maximum, note, partial, empty: value === 0 && !partial,
    label: current + ' / ' + maximum + ' ' + units };
}

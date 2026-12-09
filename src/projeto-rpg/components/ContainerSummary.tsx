import { useState } from 'react';
import type { TidyCharacterContext } from '../types';
import { TidyContainerSheet } from '../sheets/TidyContainerSheet';

/** Read-only fallback when a host publishes container data without transfer controls. */
export function ContainerSummary({ ctx }: { ctx: TidyCharacterContext }) {
  const [selected, setSelected] = useState<string | null>(null);
  const containers = ctx.sheet.containers ?? [];
  const current = containers.find((entry) => entry.id === selected);
  if (!containers.length) return null;
  return <section className="tidy5e-embedded-panel flexcol">
    <h3>Recipientes ({containers.length})</h3>
    <p className="color-text-lighter">Organização de conteúdo disponível na interface do Host.</p>
    {containers.map((entry) => <button key={entry.id} type="button" className="button button-borderless" onClick={() => setSelected(entry.id)}>
      {entry.name} · {entry.contentWeight.toLocaleString('pt-BR', { maximumFractionDigits: 3 })}{entry.unknownItems ? '+' : ''} lb
    </button>)}
    {current && <TidyContainerSheet canEdit={false} onClose={() => setSelected(null)} container={{
      id: JSON.stringify([ctx.character.id, current.id]), name: current.name,
      description: [current.description, current.unknownItems > 0 ? 'Peso parcial: há itens sem peso conhecido.' : undefined].filter(Boolean).join('\n\n'),
      currency: current.currency, weightlessContents: current.weightlessContents,
      ...(current.capacity === undefined ? {} : { capacity: { type: 'weight' as const, value: current.contentWeight, max: current.capacity, units: 'lb' } }),
      items: [...current.items, ...containers.filter((child) => child.parentId === current.id).map((child) => ({
        id: child.id, name: child.name + ' (recipiente)', quantity: 1,
        ...(child.carriedUnknown === 0 ? { weight: child.carriedWeight } : {}),
      }))],
    }} />}
  </section>;
}

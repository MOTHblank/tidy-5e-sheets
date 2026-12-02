import { useCallback, useState } from 'react';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildFacilityContextMenu } from '../context-menu/builders';
import type { TidyCharacterContext } from '../types';

export interface BastionFacility {
  id: string;
  name: string;
  kind: 'basic' | 'special';
  size: 'cramped' | 'roomy' | 'vast';
  order: string;
  hirelings: number;
  defenders: number;
  disabled: boolean;
  notes: string;
}

const SIZE_LABELS: Record<BastionFacility['size'], string> = {
  cramped: 'Apertada (4 q.)',
  roomy: 'Espaçosa (16 q.)',
  vast: 'Vasta (36 q.)',
};

const ORDERS = ['Craft', 'Empower', 'Harvest', 'Maintain', 'Recruit', 'Research', 'Trade'] as const;

function loadFacilities(key: string): BastionFacility[] {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BastionFacility[]) : [];
  } catch {
    return [];
  }
}

/**
 * 1-to-1 React port of `CharacterBastionTab.svelte` (2024 D&D 5e Bastion facilities,
 * orders, defenders, and hirelings).
 */
export function BastionTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { character, canEdit, theme } = ctx;
  const storageKey = `vtt:tidy5e:bastion:${character.id}`;
  const [facilities, setFacilities] = useState<BastionFacility[]>(() => loadFacilities(storageKey));
  const [draftName, setDraftName] = useState('');
  const [draftKind, setDraftKind] = useState<'basic' | 'special'>('special');
  const [draftSize, setDraftSize] = useState<BastionFacility['size']>('roomy');
  const { openMenu } = useTidyContextMenu();

  const updateFacilities = useCallback(
    (updater: (prev: BastionFacility[]) => BastionFacility[]) => {
      setFacilities((prev) => {
        const next = updater(prev);
        try {
          globalThis.localStorage?.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ignore quota errors
        }
        return next;
      });
    },
    [storageKey],
  );

  const addFacility = (): void => {
    const trimmed = draftName.trim();
    if (!trimmed) return;
    updateFacilities((prev) => [
      ...prev,
      {
        id: `fac-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: trimmed,
        kind: draftKind,
        size: draftSize,
        order: 'Maintain',
        hirelings: draftKind === 'special' ? 1 : 0,
        defenders: 0,
        disabled: false,
        notes: '',
      },
    ]);
    setDraftName('');
  };

  const totalDefenders = facilities.reduce((s, f) => s + f.defenders, 0);
  const totalHirelings = facilities.reduce((s, f) => s + f.hirelings, 0);
  const specialFacilities = facilities.filter((f) => f.kind === 'special');
  const basicFacilities = facilities.filter((f) => f.kind === 'basic');

  const renderGroup = (title: string, items: readonly BastionFacility[]) => (
    <section className="tidy-table">
      <header className="tidy-table-header-row theme-dark">
        <div className="tidy-table-header-cell header-label-cell primary">
          <h3>{title}</h3>
          <span className="table-header-count">{items.length}</span>
        </div>
        <div className="tidy-table-header-cell" style={{ width: '7.5rem', justifyContent: 'center' }}>
          Tamanho
        </div>
        <div className="tidy-table-header-cell" style={{ width: '7rem', justifyContent: 'center' }}>
          Ordem
        </div>
        <div className="tidy-table-header-cell" style={{ width: '6rem', justifyContent: 'flex-end' }}>
          Ações
        </div>
      </header>
      <div className="item-table-body">
        {items.length === 0 ? (
          <div className="empty-state-container" style={{ padding: '0.75rem' }}>
            <span className="color-text-lighter font-default-small">Nenhuma instalação cadastrada.</span>
          </div>
        ) : (
          items.map((fac) => (
            <div
              key={fac.id}
              className="tidy-table-row flexrow"
              style={{
                padding: '0.4rem 0.6rem',
                gap: '0.45rem',
                opacity: fac.disabled ? 0.55 : 1,
              }}
              onContextMenu={(e) => {
                openMenu(
                  e,
                  buildFacilityContextMenu({
                    canEdit,
                    disabled: fac.disabled,
                    onToggleDisabled: () => {
                      updateFacilities((prev) =>
                        prev.map((x) => (x.id === fac.id ? { ...x, disabled: !x.disabled } : x)),
                      );
                    },
                    onDelete: () => {
                      updateFacilities((prev) => prev.filter((x) => x.id !== fac.id));
                    },
                  }),
                  theme,
                );
              }}
            >
              <div className="flexcol flex1" style={{ minWidth: 0 }}>
                <strong className="font-label-medium color-text-default">{fac.name}</strong>
                <span className="font-default-small color-text-lighter">
                  Defensores: {fac.defenders} · Ajudantes: {fac.hirelings}
                  {fac.disabled ? ' · Desativada' : ''}
                </span>
              </div>
              <span className="font-default-small color-text-lighter" style={{ width: '7.5rem', textAlign: 'center' }}>
                {SIZE_LABELS[fac.size]}
              </span>
              <div style={{ width: '7rem', textAlign: 'center' }}>
                {canEdit ? (
                  <select
                    aria-label={`Ordem de ${fac.name}`}
                    value={fac.order}
                    onChange={(e) => {
                      const nextOrder = e.target.value;
                      updateFacilities((prev) =>
                        prev.map((x) => (x.id === fac.id ? { ...x, order: nextOrder } : x)),
                      );
                    }}
                    style={{
                      background: 'rgba(0,0,0,0.25)',
                      border: '1px solid rgba(159, 146, 117, 0.35)',
                      borderRadius: '4px',
                      padding: '0.15rem 0.3rem',
                      fontSize: '0.75rem',
                    }}
                  >
                    {ORDERS.map((ord) => (
                      <option key={ord} value={ord}>
                        {ord}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="pill pill-small">{fac.order}</span>
                )}
              </div>
              <div className="flexrow" style={{ width: '6rem', justifyContent: 'flex-end', gap: '0.2rem' }}>
                {canEdit && (
                  <>
                    <button
                      type="button"
                      className="button button-borderless button-icon-only"
                      title="Adicionar defensor"
                      onClick={() => {
                        updateFacilities((prev) =>
                          prev.map((x) => (x.id === fac.id ? { ...x, defenders: x.defenders + 1 } : x)),
                        );
                      }}
                    >
                      <i className="fas fa-shield-halved color-text-gold" />
                    </button>
                    <button
                      type="button"
                      className="button button-borderless button-icon-only"
                      title="Remover instalação"
                      onClick={() => {
                        updateFacilities((prev) => prev.filter((x) => x.id !== fac.id));
                      }}
                    >
                      <i className="fas fa-trash color-text-lighter" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );

  return (
    <div className="tidy-tab active" data-tab="bastion">
      <div className="tab-content">
        <div className="tidy5e-embedded-panel flexrow" style={{ gap: '1rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div className="flexrow" style={{ gap: '0.75rem' }}>
            <span className="pill pill-medium color-text-gold">
              <i className="fas fa-chess-rook" /> Instalações: {facilities.length}
            </span>
            <span className="pill pill-medium">
              <i className="fas fa-shield-halved" /> Defensores: {totalDefenders}
            </span>
            <span className="pill pill-medium">
              <i className="fas fa-users" /> Ajudantes: {totalHirelings}
            </span>
          </div>

          {canEdit && (
            <div className="flexrow" style={{ gap: '0.4rem' }}>
              <input
                type="text"
                placeholder="Nova instalação (ex.: Biblioteca Arcana)…"
                value={draftName}
                onChange={(e) => {
                  setDraftName(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addFacility();
                }}
                style={{
                  minWidth: '13rem',
                  background: 'rgba(0,0,0,0.25)',
                  border: '1px solid rgba(159, 146, 117, 0.35)',
                  borderRadius: '4px',
                  padding: '0.25rem 0.5rem',
                }}
              />
              <select
                value={draftKind}
                onChange={(e) => {
                  setDraftKind(e.target.value === 'basic' ? 'basic' : 'special');
                }}
                style={{
                  background: 'rgba(0,0,0,0.25)',
                  border: '1px solid rgba(159, 146, 117, 0.35)',
                  borderRadius: '4px',
                  padding: '0.25rem 0.4rem',
                }}
              >
                <option value="special">Especial</option>
                <option value="basic">Básica</option>
              </select>
              <select
                value={draftSize}
                onChange={(e) => {
                  setDraftSize(e.target.value as BastionFacility['size']);
                }}
                style={{
                  background: 'rgba(0,0,0,0.25)',
                  border: '1px solid rgba(159, 146, 117, 0.35)',
                  borderRadius: '4px',
                  padding: '0.25rem 0.4rem',
                }}
              >
                <option value="cramped">Apertada</option>
                <option value="roomy">Espaçosa</option>
                <option value="vast">Vasta</option>
              </select>
              <button
                type="button"
                className="button button-primary button-small"
                onClick={addFacility}
              >
                <i className="fas fa-plus" /> Adicionar
              </button>
            </div>
          )}
        </div>

        <div className="tidy-table-container">
          {renderGroup('Instalações Especiais', specialFacilities)}
          {renderGroup('Instalações Básicas', basicFacilities)}
        </div>
      </div>
    </div>
  );
}

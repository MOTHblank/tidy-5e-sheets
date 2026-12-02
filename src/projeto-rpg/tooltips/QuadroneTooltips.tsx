import { signed } from '../labels';

/**
 * 1-to-1 React ports of all 10 specialized Quadrone tooltip components from `src/tooltips/*.svelte`.
 */

export function AttunementSummaryTooltip({
  attunedItems,
  max,
}: {
  attunedItems: readonly { id: string; name: string }[];
  max: number;
}) {
  return (
    <div className="document-list-summary-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        Itens Sintonizados ({attunedItems.length}/{max})
      </h4>
      {attunedItems.length === 0 ? (
        <span className="font-default-small color-text-lighter">Nenhum item sintonizado.</span>
      ) : (
        <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          {attunedItems.map((item) => (
            <li key={item.id} className="font-default-small">
              <i className="fas fa-sun color-text-gold" style={{ marginRight: '0.35rem' }} />
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ContainerCapacityTooltip({
  value,
  max,
  units,
  itemCount,
}: {
  value: number;
  max: number;
  units: string;
  itemCount: number;
}) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="container-capacity-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.3rem' }}>
        Capacidade do Recipiente
      </h4>
      <div className="font-default-small">
        Uso: <strong>{value}</strong> / {max} {units} ({pct}%)
      </div>
      <div className="font-default-small color-text-lighter">
        Itens armazenados: {itemCount}
      </div>
    </div>
  );
}

export function GroupAbilityTooltip({
  abilityLabel,
  members,
}: {
  abilityLabel: string;
  members: readonly { id: string; name: string; score: number; mod: number; save: number }[];
}) {
  return (
    <div className="group-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {abilityLabel} do Grupo
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {members.map((m) => (
          <li key={m.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{m.name}</span>
            <span className="font-data-small">
              {m.score} ({signed(m.mod)}) · Salv {signed(m.save)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GroupMemberHpTooltip({
  members,
}: {
  members: readonly { id: string; name: string; value: number; max: number; temp?: number }[];
}) {
  return (
    <div className="group-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        Pontos de Vida do Grupo
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {members.map((m) => (
          <li key={m.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{m.name}</span>
            <span className="font-data-small">
              {m.value}/{m.max}
              {m.temp ? ` (+${m.temp})` : ''}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GroupSkillTooltip({
  skillLabel,
  members,
}: {
  skillLabel: string;
  members: readonly { id: string; name: string; total: number; passive: number }[];
}) {
  return (
    <div className="group-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {skillLabel}
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {members.map((m) => (
          <li key={m.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{m.name}</span>
            <span className="font-data-small">
              {signed(m.total)} (Pass. {m.passive})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GroupToolTooltip({
  toolLabel,
  members,
}: {
  toolLabel: string;
  members: readonly { id: string; name: string; level: string }[];
}) {
  return (
    <div className="group-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {toolLabel}
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {members.map((m) => (
          <li key={m.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{m.name}</span>
            <span className="font-default-small color-text-gold">{m.level}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GroupTraitTooltip({
  traitLabel,
  members,
}: {
  traitLabel: string;
  members: readonly { id: string; name: string; value?: string }[];
}) {
  return (
    <div className="group-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {traitLabel}
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {members.map((m) => (
          <li key={m.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{m.name}</span>
            {m.value && <span className="font-data-small color-text-lighter">{m.value}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ListItemsTooltip({
  title,
  items,
}: {
  title: string;
  items: readonly { id: string; name: string; detail?: string }[];
}) {
  return (
    <div className="document-list-summary-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {title} ({items.length})
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {items.map((item) => (
          <li key={item.id} className="flexrow" style={{ gap: '0.5rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{item.name}</span>
            {item.detail && <span className="font-default-small color-text-lighter">{item.detail}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OccupantSummaryTooltip({
  title,
  occupants,
  capacity,
}: {
  title: string;
  occupants: readonly { id: string; name: string; role?: string }[];
  capacity?: number;
}) {
  return (
    <div className="occupant-summary-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        {title} ({occupants.length}
        {capacity !== undefined ? `/${capacity}` : ''})
      </h4>
      {occupants.length === 0 ? (
        <span className="font-default-small color-text-lighter">Nenhum ocupante.</span>
      ) : (
        <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          {occupants.map((occ) => (
            <li key={occ.id} className="flexrow" style={{ gap: '0.5rem', justifyContent: 'space-between' }}>
              <span className="font-default-small">{occ.name}</span>
              {occ.role && <span className="font-default-small color-text-lighter">{occ.role}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function WeightDistributionTooltip({
  entries,
  units = 'lb',
}: {
  entries: readonly { id: string; name: string; weight: number; max?: number }[];
  units?: string;
}) {
  const total = entries.reduce((sum, e) => sum + e.weight, 0);
  return (
    <div className="weight-distribution-tooltip">
      <h4 className="font-title-small color-text-gold" style={{ margin: '0 0 0.35rem' }}>
        Distribuição de Peso ({total.toFixed(1)} {units})
      </h4>
      <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {entries.map((entry) => (
          <li key={entry.id} className="flexrow" style={{ gap: '0.75rem', justifyContent: 'space-between' }}>
            <span className="font-default-small">{entry.name}</span>
            <span className="font-data-small">
              {entry.weight.toFixed(1)}
              {entry.max !== undefined ? `/${entry.max}` : ''} {units}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

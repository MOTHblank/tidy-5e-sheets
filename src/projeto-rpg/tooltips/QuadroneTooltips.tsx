import { signed } from '../labels';
import { ContainerCapacityBar } from '../components/ContainerCapacityBar';
import { capacityPresentation } from '../sheets/container-capacity';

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
      <h3 className="font-title-small">
        Itens Sintonizados ({attunedItems.length}/{max})
      </h3>
      <hr />
      {attunedItems.length === 0 ? (
        <span className="font-default-small color-text-lighter">Nenhum item sintonizado.</span>
      ) : (
        <ul className="unlist tooltip-list">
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
  capacityType,
  itemCount,
  unknownItems,
  coinWeight,
}: {
  value: number;
  max: number;
  units: string;
  capacityType?: 'weight' | 'items';
  itemCount: number;
  unknownItems?: number;
  coinWeight?: number;
}) {
  const capacity = { value, max, units, type: capacityType ?? (units === 'itens' ? 'items' as const : 'weight' as const), ...(unknownItems === undefined ? {} : { unknownItems }), ...(coinWeight === undefined ? {} : { coinWeight }) };
  const display = capacityPresentation(capacity);
  return (
    <div className="container-capacity-tooltip">
      <h3 className="font-title-small">
        Capacidade do Recipiente
      </h3>
      <hr />
      <ContainerCapacityBar capacity={capacity} />
      {display && <div className="font-default-small color-text-lighter">{display.usageLabel}{display.severity === 'exceeded' && max !== 0 ? ' (acima da capacidade)' : ''}</div>}
      {display?.note && <div className="font-default-small color-text-lighter">{display.note}</div>}
      {coinWeight !== undefined && Number.isFinite(coinWeight) && coinWeight >= 0 && <div className="font-default-small color-text-lighter">Peso das moedas: {coinWeight.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} lb</div>}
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
    <div className="document-list-summary-tooltip group-tooltip">
      <h3 className="font-title-small">
        {abilityLabel} do Grupo
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {members.map((m) => (
          <li key={m.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip group-tooltip">
      <h3 className="font-title-small">
        Pontos de Vida do Grupo
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {members.map((m) => (
          <li key={m.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip group-tooltip">
      <h3 className="font-title-small">
        {skillLabel}
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {members.map((m) => (
          <li key={m.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip group-tooltip">
      <h3 className="font-title-small">
        {toolLabel}
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {members.map((m) => (
          <li key={m.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip group-tooltip">
      <h3 className="font-title-small">
        {traitLabel}
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {members.map((m) => (
          <li key={m.id} className="flexrow tooltip-list-row">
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
      <h3 className="font-title-small">
        {title} ({items.length})
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {items.map((item) => (
          <li key={item.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip occupant-summary-tooltip">
      <h3 className="font-title-small">
        {title} ({occupants.length}
        {capacity !== undefined ? `/${capacity}` : ''})
      </h3>
      <hr />
      {occupants.length === 0 ? (
        <span className="font-default-small color-text-lighter">Nenhum ocupante.</span>
      ) : (
        <ul className="unlist tooltip-list">
          {occupants.map((occ) => (
            <li key={occ.id} className="flexrow tooltip-list-row">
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
    <div className="document-list-summary-tooltip weight-distribution-tooltip">
      <h3 className="font-title-small">
        Distribuição de Peso ({total.toFixed(1)} {units})
      </h3>
      <hr />
      <ul className="unlist tooltip-list">
        {entries.map((entry) => (
          <li key={entry.id} className="flexrow tooltip-list-row">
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

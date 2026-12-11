import type { CSSProperties } from 'react';
import { capacityPresentation, type ContainerCapacity } from '../sheets/container-capacity';

/** CapacityBar.svelte / CapacityTracker.svelte; original meter and label CSS. */
export function ContainerCapacityBar({ capacity, showTracker = true }: { capacity: ContainerCapacity; showTracker?: boolean }) {
  const display = capacityPresentation(capacity);
  if (!display) return <span className="color-text-lighter">Capacidade não informada</span>;
  const { percent, severity, current, maximum, units, empty, label, note, status, usageLabel } = display;
  const description = [label, usageLabel, status, note].filter(Boolean).join('. ');
  return <div className={'meter progress capacity theme-dark ' + severity + (empty ? ' empty' : '')}
    role={percent === undefined ? undefined : 'meter'} aria-label="Capacidade do recipiente"
    aria-valuemin={percent === undefined ? undefined : 0} aria-valuemax={percent === undefined ? undefined : 100}
    aria-valuenow={percent} aria-valuetext={percent === undefined ? undefined : description}
    title={description} data-tooltip-direction="UP"
    style={{ '--bar-percentage': (percent ?? 0) + '%' } as CSSProperties}>
    {showTracker && <div className="label">
      <i className={capacity.type === 'weight' ? 'fas fa-weight-hanging text-label-icon' : 'fas fa-box text-label-icon'} aria-hidden="true" />
      <span className="row"><span className="value font-weight-label">{current}</span><span className="separator">/</span><span className="max color-text-default">{maximum}</span></span>
      <span><span className="units color-text-lightest">{units}</span></span>
      {status && <span className="color-text-lightest font-default-small" title={description}>{status}</span>}
    </div>}
  </div>;
}

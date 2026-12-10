import type { TidyActivityConfiguration as Config } from '../../host-api';
import { ACTIVATION, RANGE, DISTANCE, AFFECTS, AREA, CONSUMPTION, scalarActivation, scalarRange, areaWidth, areaHeight, RECOVERY_PERIOD, RECOVERY_TYPE, SCALING_MODE, RECHARGE_THRESHOLD } from './activity-configuration';

type Cost = NonNullable<Config['consumption']>[number];
type Recovery = NonNullable<Config['limitedUses']>['recovery'][number];
function Choice({ label, value, choices, onChange, empty = true }: {
  label: string; value: string; choices: Readonly<Record<string, string>>; onChange: (value: string) => void; empty?: boolean;
}) {
  return <label className="flexcol">{label}<select value={value} onChange={e => onChange(e.target.value)}>
    {empty && <option value="">Não configurado</option>}
    {value && !Object.hasOwn(choices, value) && <option value={value} disabled>{value} (importado)</option>}
    {Object.entries(choices).map(([id, text]) => <option key={id} value={id}>{text}</option>)}
  </select></label>;
}
function Expression({ label, value, onChange }: { label: string; value: string | undefined; onChange: (value: string) => void }) {
  return <label className="flexcol">{label}<input value={value ?? ''} onChange={e => onChange(e.target.value)} /></label>;
}

export function ActivityConfigurationFields({ type, value, onChange }: {
  type: string; value: Config | undefined; onChange: (value: Config) => void;
}) {
  const config = value ?? {};
  const update = <K extends keyof Config,>(key: K, next: Config[K]) => {
    const result = { ...config };
    if (next === undefined) delete result[key]; else result[key] = next;
    onChange(result);
  };
  const activation = config.activation, range = config.range, target = config.target, affects = target?.affects, area = target?.template;
  const updateTarget = <K extends keyof NonNullable<Config['target']>,>(key: K, next: NonNullable<Config['target']>[K]) => {
    const result = { ...target };
    if (next === undefined) delete result[key]; else result[key] = next;
    update('target', Object.keys(result).length ? result : undefined);
  };
  const costs = config.consumption ?? [];
  const limited = config.limitedUses;
  const scaling = config.consumptionScaling;
  const changeRecovery = (index: number, next: Recovery) => {
    if (limited) update('limitedUses', { ...limited, recovery: limited.recovery.map((row, i) => i === index ? next : row) });
  };
  const changeCost = (index: number, next: Cost) => update('consumption', costs.map((cost, i) => i === index ? next : cost));
  return <details className="flexcol">
    <summary>Configuração de ativação, alvos e consumo</summary>
    <p className="color-text-lighter font-default-small">Metadados da definição. O Host valida fórmulas, referências, permissões e gastos. Não alteram recursos atuais nem executam ações.</p>
    <fieldset className="flexcol">
      <legend>Ativação</legend>
      <Choice label="Tipo de ativação" choices={ACTIVATION} value={activation?.type ?? ''} onChange={id => update('activation', id ? { type: id, ...(scalarActivation(id) ? { value: 1 } : {}), ...(activation?.condition === undefined ? {} : { condition: activation.condition }) } : undefined)} />
      {activation && <>
        {scalarActivation(activation.type) && <label className="flexcol">Quantidade<input type="number" min={0} step={1} value={Number.isFinite(activation.value) ? activation.value : ''} onChange={e => update('activation', { ...activation, value: e.target.value === '' ? NaN : Number(e.target.value) })} /></label>}
        <Expression label="Condição" value={activation.condition} onChange={text => update('activation', { ...activation, condition: text })} />
      </>}
    </fieldset>
    {type !== 'forward' && <>
      <fieldset className="flexcol">
        <legend>Alcance</legend>
        <Choice label="Unidade de alcance" choices={RANGE} value={range?.units ?? ''} onChange={units => update('range', units ? { units, ...(scalarRange(units) ? { value: range?.value ?? '5' } : {}) } : undefined)} />
        {range && <>
          {scalarRange(range.units) && <Expression label="Distância (valor ou fórmula)" value={range.value} onChange={text => update('range', { ...range, value: text })} />}
          <Expression label="Condição especial" value={range.special} onChange={text => update('range', { ...range, special: text })} />
        </>}
      </fieldset>
      <fieldset className="flexcol">
        <legend>Alvos e área</legend>
        <Choice label="Tipo de alvo" choices={AFFECTS} value={affects?.type ?? ''} onChange={id => updateTarget('affects', id ? { type: id } : undefined)} />
        {affects && <>
          {affects.type !== 'self' && <Expression label="Quantidade de alvos (opcional)" value={affects.count} onChange={text => {
            const next = { ...affects }; if (text.trim()) next.count = text; else delete next.count; updateTarget('affects', next);
          }} />}
          <Expression label="Restrição de alvo" value={affects.special} onChange={text => updateTarget('affects', { ...affects, special: text })} />
        </>}
        <Choice label="Forma da área" choices={AREA} value={area?.type ?? ''} onChange={id => updateTarget('template', id ? { type: id, units: area?.units ?? 'ft', size: area?.size ?? '5', ...(areaWidth(id) ? { width: area?.width ?? '5' } : {}), ...(areaHeight(id) ? { height: area?.height ?? '5' } : {}) } : undefined)} />
        {area && <>
          <Choice label="Unidade da área" choices={DISTANCE} value={area.units} empty={false} onChange={units => updateTarget('template', { ...area, units })} />
          <Expression label="Dimensão principal (valor ou fórmula)" value={area.size} onChange={text => updateTarget('template', { ...area, size: text })} />
          {areaWidth(area.type) && <Expression label="Largura / espessura" value={area.width} onChange={text => updateTarget('template', { ...area, width: text })} />}
          {areaHeight(area.type) && <Expression label="Altura" value={area.height} onChange={text => updateTarget('template', { ...area, height: text })} />}
        </>}
        <label className="flexcol">Solicitar seleção de alvos<select value={target?.prompt === undefined ? '' : String(target.prompt)} onChange={e => updateTarget('prompt', e.target.value === '' ? undefined : e.target.value === 'true')}>
          <option value="">Padrão do Host</option><option value="true">Sim</option><option value="false">Não</option>
        </select></label>
      </fieldset>
    </>}
    <fieldset className="flexcol">
      <legend>Consumo declarado</legend>
      {costs.map((cost, i) => <div key={i} className="flexcol">
        <Choice label={'Tipo de consumo ' + (i + 1)} value={cost.type} choices={CONSUMPTION} empty={false} onChange={id => changeCost(i, { type: id, value: cost.value })} />
        <Expression label="Quantidade ou fórmula" value={cost.value} onChange={text => changeCost(i, { ...cost, value: text })} />
        <Expression label="Referência do recurso (opcional; ID do Host)" value={cost.target} onChange={text => {
          const next = { ...cost }; if (text.trim()) next.target = text; else delete next.target; changeCost(i, next);
        }} />
        <Choice label="Modo de escalonamento do consumo" value={cost.scaling?.mode ?? ''} choices={cost.type === 'spellSlots' ? SCALING_MODE : { amount: SCALING_MODE.amount }} onChange={mode => {
          const next = { ...cost };
          if (mode) next.scaling = { ...cost.scaling, mode }; else delete next.scaling;
          changeCost(i, next);
        }} />
        {cost.scaling && <Expression label="Fórmula adicional de escalonamento (opcional)" value={cost.scaling.formula} onChange={text => {
          const next = { mode: cost.scaling?.mode ?? 'amount', ...cost.scaling };
          if (text.trim()) next.formula = text; else delete next.formula;
          changeCost(i, { ...cost, scaling: next });
        }} />}
        <button type="button" className="button button-borderless" onClick={() => update('consumption', costs.length === 1 ? undefined : costs.filter((_, index) => index !== i))}>Remover consumo {i + 1}</button>
      </div>)}
      <button type="button" className="button button-borderless" onClick={() => update('consumption', [...costs, { type: 'activityUses', value: '1' }])}>Adicionar consumo</button>
    </fieldset>
    <fieldset className="flexcol">
      <legend>Escalonamento</legend>
      <label className="flexcol">Permitir escalonamento<select value={scaling === undefined ? '' : String(scaling.allowed)} onChange={e => update('consumptionScaling', e.target.value === '' ? undefined : e.target.value === 'true' ? { allowed: true, ...(scaling?.max === undefined ? {} : { max: scaling.max }) } : { allowed: false })}>
        <option value="">Padrão do Host</option><option value="true">Sim</option><option value="false">Não</option>
      </select></label>
      {scaling?.allowed && <Expression label="Máximo de escalonamento (opcional)" value={scaling.max} onChange={text => {
        const next = { ...scaling }; if (text.trim()) next.max = text; else delete next.max; update('consumptionScaling', next);
      }} />}
      <p className="color-text-lighter font-default-small">O escalonamento herdado do item ou da magia depende do Host.</p>
    </fieldset>
    <fieldset className="flexcol">
      <legend>Usos limitados e recuperação</legend>
      {!limited ? <button type="button" className="button button-borderless" onClick={() => update('limitedUses', { max: '1', recovery: [] })}>Configurar usos limitados</button> : <>
        <Expression label="Máximo de usos (valor ou fórmula)" value={limited.max} onChange={text => update('limitedUses', { ...limited, max: text })} />
        {limited.recovery.map((row, i) => <div className="flexcol" key={i}>
          <Choice label={'Período de recuperação ' + (i + 1)} value={row.period.startsWith('@scale') ? '@scale' : row.period} choices={{ ...RECOVERY_PERIOD, '@scale': 'Valor escalonado' }} empty={false} onChange={period => changeRecovery(i, period === 'recharge'
            ? { period, type: 'recoverAll', formula: '6' }
            : { period: period === '@scale' ? '@scale.' : period, type: row.type, ...(row.type === 'formula' ? { formula: row.formula ?? '1' } : {}) })} />
          {row.period.startsWith('@scale') && <Expression label="Referência do período (@scale.classe.valor)" value={row.period} onChange={period => changeRecovery(i, { ...row, period: period.startsWith('@scale') ? period : '@scale.' + period })} />}
          {row.period === 'recharge' ? <Choice label="Resultado de recarga (d6)" value={row.formula ?? ''} choices={RECHARGE_THRESHOLD} empty={false} onChange={formula => changeRecovery(i, { period: row.period, type: 'recoverAll', formula })} />
            : <>
              <Choice label="Tipo de recuperação" value={row.type} choices={RECOVERY_TYPE} empty={false} onChange={type => changeRecovery(i, { period: row.period, type, ...(type === 'formula' ? { formula: row.formula ?? '1' } : {}) })} />
              {row.type === 'formula' && <Expression label="Fórmula de recuperação" value={row.formula} onChange={formula => changeRecovery(i, { ...row, formula })} />}
            </>}
          <button type="button" className="button button-borderless" onClick={() => update('limitedUses', { ...limited, recovery: limited.recovery.filter((_, index) => index !== i) })}>Remover recuperação {i + 1}</button>
        </div>)}
        <button type="button" className="button button-borderless" onClick={() => update('limitedUses', { ...limited, recovery: [...limited.recovery, { period: 'lr', type: 'recoverAll' }] })}>Adicionar recuperação</button>
        <button type="button" className="button button-borderless" onClick={() => update('limitedUses', undefined)}>Remover limite declarado</button>
      </>}
      <p className="color-text-lighter font-default-small">O máximo declarado e a recuperação não alteram o contador de usos atual.</p>
    </fieldset>
    {value && <button type="button" className="button button-borderless" onClick={() => onChange({})}>Limpar configuração declarada</button>}
  </details>;
}

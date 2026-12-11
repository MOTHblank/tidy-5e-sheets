import { ActivityFormField } from './ActivityFormField';
import type { TidySpecialActivityConfiguration as Special, TidyCreatureProfile as Profile } from '../../host-api';
import { ABILITIES } from './activity-roll-configuration';
import { SPELL_PROPERTIES, CREATURE_SIZES, CREATURE_TYPES, MOVEMENT, SUMMON_MODE, TRANSFORM_MODE, DISTANCE_UNITS, SUMMON_BONUSES, isSpecialKind, emptySpecial } from './activity-special-configuration';

function Field({ label, value, change }: { label: string; value: string | undefined; change: (value: string) => void }) {
  return <ActivityFormField label={label}><input value={value ?? ''} onChange={e => change(e.target.value)} /></ActivityFormField>;
}
function Choice({ label, value, options, change, required = false }: { label: string; value: string | undefined; options: Readonly<Record<string, string>>; change: (value: string) => void; required?: boolean }) {
  return <ActivityFormField label={label}><select value={value ?? ''} onChange={e => change(e.target.value)}>
    {!required && <option value="">Padrão / não configurado</option>}
    {value && !Object.hasOwn(options, value) && <option value={value} disabled>{value} (importado)</option>}
    {Object.entries(options).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
  </select></ActivityFormField>;
}
function Multiple({ label, values, options, change }: { label: string; values: readonly string[] | undefined; options: Readonly<Record<string, string>>; change: (values: string[]) => void }) {
  return <ActivityFormField label={label}><select multiple value={[...(values ?? [])]} onChange={e => change(Array.from(e.target.selectedOptions, option => option.value))}>
    {Object.entries(options).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
    {(values ?? []).filter(key => !Object.hasOwn(options, key)).map(key => <option key={key} value={key}>{key} (importado)</option>)}
  </select></ActivityFormField>;
}
function Flag({ label, value, change }: { label: string; value: boolean | undefined; change: (value: boolean | undefined) => void }) {
  return <ActivityFormField label={label}><select value={value === undefined ? '' : String(value)} onChange={e => change(e.target.value === '' ? undefined : e.target.value === 'true')}>
    <option value="">Padrão do Host</option><option value="true">Sim</option><option value="false">Não</option>
  </select></ActivityFormField>;
}
function NumberField({ label, value, max, change }: { label: string; value: number | undefined; max?: number; change: (value: number | undefined) => void }) {
  return <ActivityFormField label={label}><input type="number" min={0} max={max} step={1} value={value ?? ''} onChange={e => change(e.target.value === '' ? undefined : Number(e.target.value))} /></ActivityFormField>;
}
function set<T extends object, K extends keyof T>(row: T, key: K, value: T[K]): T {
  const next = { ...row };
  if (value === undefined || value === '') delete next[key]; else next[key] = value;
  return next;
}
function IDs({ label, values, change }: { label: string; values: readonly string[] | undefined; change: (values: string[]) => void }) {
  return <div className="flexcol">
    <span>{label} (IDs do Host)</span>
    {(values ?? []).map((value, i) => <div className="flexrow" key={i}>
      <Field label={label + ' ' + (i + 1)} value={value} change={text => change((values ?? []).map((id, index) => index === i ? text : id))} />
      <button type="button" className="button button-borderless" onClick={() => change((values ?? []).filter((_, index) => index !== i))}>Remover</button>
    </div>)}
    <button type="button" className="button button-borderless" onClick={() => change([...(values ?? []), ''])}>Adicionar {label.toLowerCase()}</button>
  </div>;
}
function ProfileFields({ profiles, summon, mode, change }: { profiles: readonly Profile[]; summon: boolean; mode: 'direct' | 'cr' | 'form'; change: (profiles: Profile[]) => void }) {
  const update = (i: number, row: Profile) => change(profiles.map((p, index) => index === i ? row : p));
  return <div className="flexcol">
    {profiles.map((row, i) => <fieldset className="flexcol" key={row.id}>
      <legend>Perfil {i + 1}</legend>
      <Field label="Nome do perfil" value={row.name} change={name => update(i, { ...row, name })} />
      <Field label="Referência da criatura (ID do Host)" value={row.actorId} change={id => update(i, set(row, 'actorId', id))} />
      <Field label="Nível de desafio (valor ou fórmula)" value={row.cr} change={cr => update(i, set(row, 'cr', cr))} />
      {summon && <Field label="Quantidade (valor ou fórmula)" value={row.count} change={count => update(i, { ...row, count })} />}
      <NumberField label="Nível mínimo" value={row.minLevel} change={min => update(i, set(row, 'minLevel', min))} />
      <NumberField label="Nível máximo" value={row.maxLevel} change={max => update(i, set(row, 'maxLevel', max))} />
      <Multiple label="Tipos de criatura" values={row.types} options={CREATURE_TYPES} change={types => update(i, { ...row, types })} />
      {!summon && <>
        <Multiple label="Tamanhos" values={row.sizes} options={CREATURE_SIZES} change={sizes => update(i, { ...row, sizes })} />
        <Multiple label="Movimentos" values={row.movement} options={MOVEMENT} change={movement => update(i, { ...row, movement })} />
      </>}
      <button type="button" className="button button-borderless" onClick={() => change(profiles.filter((_, index) => index !== i))}>Remover perfil</button>
    </fieldset>)}
    {mode !== 'form' && <button type="button" className="button button-borderless" onClick={() => change([...profiles, { id: crypto.randomUUID(), name: 'Novo perfil', ...(summon ? { count: '1' } : {}), ...(mode === 'cr' ? { cr: '1' } : {}) }])}>Adicionar perfil</button>}
    {mode === 'form' && <p className="color-text-lighter font-default-small">As formas são definidas pelos vínculos de efeitos do item. Perfis de criaturas não são executados neste modo.</p>}
  </div>;
}

export function ActivitySpecialFields({ type, value, onChange }: { type: string; value: Special | undefined; onChange: (value: Special | undefined) => void }) {
  if (!isSpecialKind(type)) return null;
  const special = value?.kind === type ? value : undefined;
  if (!special) return <fieldset className="flexcol"><legend>Configuração especializada</legend><button type="button" className="button button-borderless" onClick={() => onChange(emptySpecial(type))}>Configurar atividade especializada</button></fieldset>;
  return <fieldset className="flexcol">
    <legend>Configuração especializada</legend>
    <p className="color-text-lighter font-default-small">Referências e fórmulas declaradas. Apenas o Host pode resolver documentos, criar criaturas, aplicar efeitos ou mover fichas.</p>
    {special.kind === 'cast' && <>
      <Field label="Magia vinculada (ID do Host)" value={special.spellId} change={id => onChange(set(special, 'spellId', id))} />
      <Choice label="Atributo de conjuração" value={special.ability} options={ABILITIES} change={ability => onChange(set(special, 'ability', ability))} />
      <NumberField label="Círculo de magia" value={special.level} max={9} change={level => onChange(set(special, 'level', level))} />
      <Multiple label="Propriedades da magia" values={special.properties} options={SPELL_PROPERTIES} change={properties => onChange({ ...special, properties })} />
      <Flag label="Livro de magias" value={special.spellbook} change={spellbook => onChange(set(special, 'spellbook', spellbook))} />
      <Flag label="Sobrescrever ataque e CD" value={special.challenge?.override} change={override => onChange(set(special, 'challenge', override === undefined ? undefined : override ? { ...special.challenge, override } : { override }))} />
      {special.challenge?.override && <>
        <Field label="Fórmula de ataque mágico" value={special.challenge.attack} change={attack => onChange({ ...special, challenge: set({ ...special.challenge, override: true }, 'attack', attack) })} />
        <Field label="Fórmula da CD mágica" value={special.challenge.save} change={save => onChange({ ...special, challenge: set({ ...special.challenge, override: true }, 'save', save) })} />
      </>}
    </>}
    {(special.kind === 'summon' || special.kind === 'transform') && <>
      <Choice label="Modo do perfil" value={special.mode} options={special.kind === 'summon' ? SUMMON_MODE : TRANSFORM_MODE} required change={mode => {
        if (mode === 'direct' || mode === 'cr') onChange({ ...special, mode });
        else if (mode === 'form' && special.kind === 'transform') onChange({ ...special, mode });
      }} />
      <ProfileFields profiles={special.profiles} mode={special.mode} summon={special.kind === 'summon'} change={profiles => onChange({ ...special, profiles })} />
    </>}
    {special.kind === 'summon' && <>
      <Multiple label="Tamanhos permitidos" values={special.sizes} options={CREATURE_SIZES} change={sizes => onChange({ ...special, sizes })} />
      <Multiple label="Tipos permitidos" values={special.types} options={CREATURE_TYPES} change={types => onChange({ ...special, types })} />
      <Flag label="Solicitar escolha de invocação" value={special.prompt} change={prompt => onChange(set(special, 'prompt', prompt))} />
      <Choice label="Atributo herdado" value={special.match?.ability} options={ABILITIES} change={ability => onChange({ ...special, match: set({ ...special.match }, 'ability', ability) })} />
      {([['attacks', 'Herdar ataques'], ['disposition', 'Herdar disposição'], ['proficiency', 'Herdar proficiência'], ['saves', 'Herdar salvaguardas']] as const).map(([key, label]) =>
        <Flag key={key} label={label} value={special.match?.[key]} change={flag => onChange({ ...special, match: set({ ...special.match }, key, flag) })} />)}
      {(Object.entries(SUMMON_BONUSES) as [keyof typeof SUMMON_BONUSES, string][]).map(([key, label]) =>
        <Field key={key} label={'Bônus de ' + label + ' (fórmula)'} value={special.bonuses?.[key]} change={formula => onChange({ ...special, bonuses: set({ ...special.bonuses }, key, formula) })} />)}
      <Field label="PV temporários (fórmula)" value={special.tempHP} change={tempHP => onChange(set(special, 'tempHP', tempHP))} />
    </>}
    {special.kind === 'transform' && <>
      <Field label="Predefinição (ID do Host)" value={special.preset} change={preset => onChange(set(special, 'preset', preset))} />
      <Flag label="Personalizar transformação" value={special.customize} change={customize => onChange(set(special, 'customize', customize))} />
      <Flag label="Permitir forma original" value={special.formless} change={formless => onChange(set(special, 'formless', formless))} />
    </>}
    {special.kind === 'enchant' && <>
      <Flag label="Encantar o próprio item" value={special.self} change={self => onChange(set(special, 'self', self))} />
      <Flag label="Permitir itens mágicos" value={special.allowMagical} change={allowMagical => onChange(set(special, 'allowMagical', allowMagical))} />
      <Field label="Tipo de item (ID do Host)" value={special.itemType} change={itemType => onChange(set(special, 'itemType', itemType))} />
      <IDs label="Categoria" values={special.categories} change={categories => onChange({ ...special, categories })} />
      <IDs label="Propriedade" values={special.properties} change={properties => onChange({ ...special, properties })} />
      <p className="color-text-lighter font-default-small">Selecione os efeitos declarados na seção de efeitos do item. Efeitos de encantamento e riders dependem do Host.</p>
    </>}
    {special.kind === 'teleport' && <>
      <label><input type="checkbox" checked={special.override} onChange={e => onChange(e.target.checked ? { ...special, override: true, units: special.units ?? 'ft', value: special.value ?? '30' } : { kind: 'teleport', override: false })} /> Sobrescrever alcance</label>
      {special.override && <>
        <Choice label="Unidade de teleporte" value={special.units} options={DISTANCE_UNITS} required change={units => onChange({ ...special, units })} />
        <Field label="Distância (fórmula; vazio = ilimitada)" value={special.value} change={distance => onChange(set(special, 'value', distance))} />
      </>}
    </>}
    <button type="button" className="button button-borderless" onClick={() => onChange(undefined)}>Limpar configuração especializada</button>
  </fieldset>;
}

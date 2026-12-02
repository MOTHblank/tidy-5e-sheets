import type { TidyItemSubtype } from '../../host-api';

export interface ItemDetailFieldSpec {
  key: string;
  label: string;
  kind: 'text' | 'number' | 'boolean' | 'select';
  options?: readonly { value: string; label: string }[];
  placeholder?: string;
}

/**
 * 1-to-1 field definitions for all 13 Quadrone item subtype detail tabs
 * (`src/sheets/quadrone/item/tabs/Item*DetailsTab.svelte`).
 */
export const ITEM_SUBTYPE_FIELDS: Record<TidyItemSubtype, readonly ItemDetailFieldSpec[]> = {
  weapon: [
    {
      key: 'weaponType',
      label: 'Categoria da Arma',
      kind: 'select',
      options: [
        { value: 'simpleM', label: 'Simples Corpo a Corpo' },
        { value: 'simpleR', label: 'Simples à Distância' },
        { value: 'martialM', label: 'Marcial Corpo a Corpo' },
        { value: 'martialR', label: 'Marcial à Distância' },
        { value: 'natural', label: 'Arma Natural' },
      ],
    },
    { key: 'damage', label: 'Dano Base', kind: 'text', placeholder: '1d8' },
    { key: 'damageType', label: 'Tipo de Dano', kind: 'text', placeholder: 'slashing' },
    { key: 'versatile', label: 'Dano Versátil', kind: 'text', placeholder: '1d10' },
    { key: 'rangeNormal', label: 'Alcance Normal (ft)', kind: 'number' },
    { key: 'rangeLong', label: 'Alcance Longo (ft)', kind: 'number' },
    { key: 'mastery', label: 'Maestria de Arma', kind: 'text', placeholder: 'Sap / Vex / Topple' },
    { key: 'magicalBonus', label: 'Bônus Mágico', kind: 'number' },
    { key: 'proficient', label: 'Proficiente', kind: 'boolean' },
  ],
  spell: [
    { key: 'level', label: 'Círculo (0 = Truque)', kind: 'number' },
    {
      key: 'school',
      label: 'Escola de Magia',
      kind: 'select',
      options: [
        { value: 'abj', label: 'Abjuração' },
        { value: 'con', label: 'Conjuração' },
        { value: 'div', label: 'Adivinhação' },
        { value: 'enc', label: 'Encantamento' },
        { value: 'evo', label: 'Evocação' },
        { value: 'ill', label: 'Ilusão' },
        { value: 'nec', label: 'Necromancia' },
        { value: 'trs', label: 'Transmutação' },
      ],
    },
    { key: 'castingTime', label: 'Tempo de Conjuração', kind: 'text', placeholder: '1 Ação' },
    { key: 'range', label: 'Alcance', kind: 'text', placeholder: '60 ft' },
    { key: 'duration', label: 'Duração', kind: 'text', placeholder: 'Instantânea' },
    { key: 'components', label: 'Componentes', kind: 'text', placeholder: 'V, S, M' },
    { key: 'materials', label: 'Componente Material', kind: 'text' },
    { key: 'concentration', label: 'Concentração', kind: 'boolean' },
    { key: 'ritual', label: 'Ritual', kind: 'boolean' },
    {
      key: 'preparationMethod',
      label: 'Método de Preparo',
      kind: 'select',
      options: [
        { value: 'spell', label: 'Preparada' },
        { value: 'always', label: 'Sempre Preparada' },
        { value: 'pact', label: 'Magia de Pacto' },
        { value: 'atwill', label: 'À Vontade' },
        { value: 'innate', label: 'Inata' },
        { value: 'ritual', label: 'Apenas Ritual' },
      ],
    },
  ],
  equipment: [
    {
      key: 'armorType',
      label: 'Tipo de Equipamento',
      kind: 'select',
      options: [
        { value: 'light', label: 'Armadura Leve' },
        { value: 'medium', label: 'Armadura Média' },
        { value: 'heavy', label: 'Armadura Pesada' },
        { value: 'shield', label: 'Escudo' },
        { value: 'clothing', label: 'Vestimenta' },
        { value: 'trinket', label: 'Adorno / Item Maravilhoso' },
      ],
    },
    { key: 'baseAc', label: 'CA Base', kind: 'number' },
    { key: 'maxDex', label: 'Máx. Mod. Destreza', kind: 'number' },
    { key: 'strengthReq', label: 'Força Mínima', kind: 'number' },
    { key: 'stealthDisadvantage', label: 'Desvantagem em Furtividade', kind: 'boolean' },
    { key: 'magicalBonus', label: 'Bônus Mágico', kind: 'number' },
  ],
  consumable: [
    {
      key: 'consumableType',
      label: 'Tipo de Consumível',
      kind: 'select',
      options: [
        { value: 'potion', label: 'Poção' },
        { value: 'scroll', label: 'Pergaminho' },
        { value: 'wand', label: 'Varinha' },
        { value: 'ammo', label: 'Munição' },
        { value: 'poison', label: 'Veneno' },
        { value: 'food', label: 'Provisão / Comida' },
      ],
    },
    { key: 'usesValue', label: 'Usos Restantes', kind: 'number' },
    { key: 'usesMax', label: 'Usos Máximos', kind: 'number' },
    { key: 'recovery', label: 'Recuperação', kind: 'text', placeholder: 'Nenhum / Amanhecer' },
    { key: 'autoDestroy', label: 'Destruir ao Esgotar', kind: 'boolean' },
  ],
  feat: [
    {
      key: 'featType',
      label: 'Categoria',
      kind: 'select',
      options: [
        { value: 'class', label: 'Característica de Classe' },
        { value: 'species', label: 'Traço de Espécie' },
        { value: 'background', label: 'Antecedente' },
        { value: 'origin', label: 'Talento de Origem' },
        { value: 'general', label: 'Talento Geral' },
        { value: 'fightingStyle', label: 'Estilo de Luta' },
        { value: 'epicBoon', label: 'Dádiva Épica' },
      ],
    },
    { key: 'prerequisites', label: 'Pré-requisitos', kind: 'text' },
    { key: 'usesMax', label: 'Usos Máximos', kind: 'number' },
    { key: 'recovery', label: 'Recuperação', kind: 'text', placeholder: 'Descanso Curto / Longo' },
    { key: 'repeatable', label: 'Repetível', kind: 'boolean' },
  ],
  class: [
    {
      key: 'hitDie',
      label: 'Dado de Vida',
      kind: 'select',
      options: [
        { value: 'd6', label: 'd6' },
        { value: 'd8', label: 'd8' },
        { value: 'd10', label: 'd10' },
        { value: 'd12', label: 'd12' },
      ],
    },
    { key: 'levels', label: 'Níveis na Classe', kind: 'number' },
    { key: 'primaryAbility', label: 'Atributo Principal', kind: 'text', placeholder: 'FOR / DES' },
    {
      key: 'spellcastingProgression',
      label: 'Progressão Mágica',
      kind: 'select',
      options: [
        { value: 'none', label: 'Nenhuma' },
        { value: 'full', label: 'Completa' },
        { value: 'half', label: 'Meia' },
        { value: 'third', label: 'Um Terço' },
        { value: 'pact', label: 'Magia de Pacto' },
      ],
    },
    { key: 'spellcastingAbility', label: 'Atributo de Conjuração', kind: 'text', placeholder: 'INT / SAB / CAR' },
  ],
  subclass: [
    { key: 'classIdentifier', label: 'Classe Principal', kind: 'text', placeholder: 'fighter / wizard' },
    {
      key: 'spellcastingProgression',
      label: 'Progressão Mágica',
      kind: 'select',
      options: [
        { value: 'none', label: 'Nenhuma' },
        { value: 'third', label: 'Um Terço' },
        { value: 'half', label: 'Meia' },
      ],
    },
    { key: 'spellcastingAbility', label: 'Atributo de Conjuração', kind: 'text' },
  ],
  species: [
    { key: 'creatureType', label: 'Tipo de Criatura', kind: 'text', placeholder: 'Humanoid' },
    { key: 'size', label: 'Tamanho', kind: 'text', placeholder: 'Médio ou Pequeno' },
    { key: 'speed', label: 'Deslocamento Base (ft)', kind: 'number' },
    { key: 'darkvision', label: 'Visão no Escuro (ft)', kind: 'number' },
    { key: 'languages', label: 'Idiomas', kind: 'text' },
  ],
  background: [
    { key: 'abilityScores', label: 'Atributos do Antecedente', kind: 'text', placeholder: 'FOR, CON, CAR' },
    { key: 'originFeat', label: 'Talento de Origem', kind: 'text' },
    { key: 'skills', label: 'Perícias Concedidas', kind: 'text' },
    { key: 'tool', label: 'Ferramenta Concedida', kind: 'text' },
    { key: 'startingEquipment', label: 'Equipamento Inicial', kind: 'text' },
  ],
  tool: [
    {
      key: 'toolType',
      label: 'Categoria da Ferramenta',
      kind: 'select',
      options: [
        { value: 'artisan', label: 'Ferramentas de Artesão' },
        { value: 'game', label: 'Conjunto de Jogos' },
        { value: 'music', label: 'Instrumento Musical' },
        { value: 'kit', label: 'Kit Especializado' },
      ],
    },
    { key: 'ability', label: 'Atributo Padrão', kind: 'text', placeholder: 'DES / INT / SAB' },
    { key: 'bonus', label: 'Bônus Adicional', kind: 'text' },
  ],
  loot: [
    {
      key: 'lootType',
      label: 'Categoria de Saque',
      kind: 'select',
      options: [
        { value: 'treasure', label: 'Tesouro' },
        { value: 'gem', label: 'Gema' },
        { value: 'art', label: 'Objeto de Arte' },
        { value: 'trade', label: 'Mercadoria' },
        { value: 'junk', label: 'Bugiganga' },
      ],
    },
    { key: 'origin', label: 'Origem / Procedência', kind: 'text' },
  ],
  facility: [
    {
      key: 'facilityType',
      label: 'Tipo de Instalação',
      kind: 'select',
      options: [
        { value: 'special', label: 'Especial' },
        { value: 'basic', label: 'Básica' },
      ],
    },
    {
      key: 'facilitySize',
      label: 'Tamanho',
      kind: 'select',
      options: [
        { value: 'cramped', label: 'Apertada (4 q.)' },
        { value: 'roomy', label: 'Espaçosa (16 q.)' },
        { value: 'vast', label: 'Vasta (36 q.)' },
      ],
    },
    { key: 'minLevel', label: 'Nível Mínimo', kind: 'number' },
    { key: 'order', label: 'Ordem Atual', kind: 'text', placeholder: 'Craft / Research / Maintain' },
    { key: 'hirelings', label: 'Ajudantes', kind: 'number' },
    { key: 'defenders', label: 'Defensores', kind: 'number' },
    { key: 'disabled', label: 'Desativada', kind: 'boolean' },
  ],
  renown: [
    { key: 'organization', label: 'Facção / Organização', kind: 'text' },
    { key: 'renownLevel', label: 'Pontuação de Renome', kind: 'number' },
    { key: 'rank', label: 'Patente / Título', kind: 'text' },
    { key: 'benefits', label: 'Benefícios', kind: 'text' },
  ],
};

export interface ItemSubtypeDetailsProps {
  subtype: TidyItemSubtype;
  details: Readonly<Record<string, string | number | boolean | undefined>>;
  editable: boolean;
  onChangeDetail?: (key: string, value: string | number | boolean) => void;
}

/**
 * Renders the dedicated Quadrone Details form for any of the 13 item subtypes,
 * plus any additional custom keys present in `details`.
 */
export function ItemSubtypeDetails({
  subtype,
  details,
  editable,
  onChangeDetail,
}: ItemSubtypeDetailsProps) {
  const fields = ITEM_SUBTYPE_FIELDS[subtype];
  const knownKeys = new Set(fields.map((f) => f.key));
  const extraEntries = Object.entries(details).filter(
    ([k, v]) => !knownKeys.has(k) && v !== undefined && v !== '',
  );

  const inputStyle = {
    background: 'rgba(0, 0, 0, 0.22)',
    color: 'var(--t5e-color-text-default)',
    border: '1px solid rgba(159, 146, 117, 0.35)',
    borderRadius: '4px',
    padding: '0.2rem 0.45rem',
    minWidth: '10rem',
  };

  return (
    <div className="item-table-body">
      {fields.map((field) => {
        const raw = details[field.key];
        return (
          <div
            key={field.key}
            className="tidy-table-row flexrow"
            style={{ padding: '0.4rem 0.65rem', justifyContent: 'space-between', gap: '0.75rem' }}
          >
            <label className="font-label-medium color-text-gold" htmlFor={`item-detail-${field.key}`}>
              {field.label}
            </label>

            {editable && onChangeDetail ? (
              field.kind === 'boolean' ? (
                <input
                  id={`item-detail-${field.key}`}
                  type="checkbox"
                  checked={Boolean(raw)}
                  onChange={(e) => {
                    onChangeDetail(field.key, e.target.checked);
                  }}
                />
              ) : field.kind === 'select' && field.options ? (
                <select
                  id={`item-detail-${field.key}`}
                  style={inputStyle}
                  value={typeof raw === 'string' ? raw : ''}
                  onChange={(e) => {
                    onChangeDetail(field.key, e.target.value);
                  }}
                >
                  <option value="">—</option>
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : field.kind === 'number' ? (
                <input
                  id={`item-detail-${field.key}`}
                  type="number"
                  style={inputStyle}
                  value={typeof raw === 'number' || typeof raw === 'string' ? raw : ''}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    onChangeDetail(field.key, Number.isFinite(num) ? num : 0);
                  }}
                />
              ) : (
                <input
                  id={`item-detail-${field.key}`}
                  type="text"
                  style={inputStyle}
                  placeholder={field.placeholder}
                  value={raw === undefined ? '' : String(raw)}
                  onChange={(e) => {
                    onChangeDetail(field.key, e.target.value);
                  }}
                />
              )
            ) : (
              <span className="font-data-medium color-text-default">
                {field.kind === 'boolean'
                  ? raw
                    ? 'Sim'
                    : 'Não'
                  : field.kind === 'select' && field.options
                    ? (field.options.find((o) => o.value === raw)?.label ?? (raw ? String(raw) : '—'))
                    : raw !== undefined && raw !== ''
                      ? String(raw)
                      : '—'}
              </span>
            )}
          </div>
        );
      })}

      {extraEntries.map(([key, val]) => (
        <div
          key={key}
          className="tidy-table-row flexrow"
          style={{ padding: '0.4rem 0.65rem', justifyContent: 'space-between' }}
        >
          <span className="font-label-medium color-text-lighter">{key}</span>
          <span className="font-data-medium color-text-default">
            {typeof val === 'boolean' ? (val ? 'Sim' : 'Não') : String(val)}
          </span>
        </div>
      ))}
    </div>
  );
}

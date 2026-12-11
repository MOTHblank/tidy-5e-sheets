import { hasSpellFilters, toggleSpellFilter, type SpellFilterChoices, type SpellFilterKey } from '../spellbook';

interface SpellbookFiltersProps {
  filters: SpellFilterChoices;
  onChange: (next: SpellFilterChoices) => void;
  hasRitual: boolean;
  hasPreparation: boolean;
}

const FILTER_BUTTON = 'button button-secondary button-toggle';

export function SpellbookFilters({ filters, onChange, hasRitual, hasPreparation }: SpellbookFiltersProps) {
  const choose = (key: SpellFilterKey, include: boolean) => onChange(toggleSpellFilter(filters, key, include));
  const facet = (key: 'ritual' | 'concentration', label: string, short: string) => {
    const state = filters[key];
    const description = state === true ? 'Incluindo' : state === false ? 'Excluindo' : 'Sem filtro';
    return <button type="button"
      className={FILTER_BUTTON + (state === true ? ' include active' : state === false ? ' exclude' : '')}
      data-filter-text={label} data-filter-abbr={short}
      aria-label={label} aria-pressed={state === true ? true : state === false ? 'mixed' : false}
      aria-description={description + '. Use o menu de contexto ou Shift+F10 para excluir.'}
      title={label + ': ' + description + '. Clique secundário ou Shift+F10 para excluir.'}
      onClick={() => choose(key, true)}
      onContextMenu={event => { event.preventDefault(); event.stopPropagation(); choose(key, false); }}
      onKeyDown={event => {
        if (event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey)) return;
        event.preventDefault(); event.stopPropagation(); choose(key, false);
      }}>{label}</button>;
  };

  const all = !hasSpellFilters(filters);
  return <div className="button-group flexrow spellbook-filters" role="group" aria-label="Filtrar tipo de magia">
    <button type="button" className={FILTER_BUTTON + (all ? ' active' : '')} aria-pressed={all} onClick={() => onChange({})}>Todas</button>
    {(hasRitual || filters.ritual !== undefined) && facet('ritual', 'Ritual', 'Rit.')}
    {facet('concentration', 'Concentração', 'Conc.')}
    {(hasPreparation || filters.prepared !== undefined) && <>
      <button type="button" className={FILTER_BUTTON + (filters.prepared === true ? ' active' : '')}
        aria-pressed={filters.prepared === true} onClick={() => choose('prepared', true)}>Preparadas</button>
      <button type="button" className={FILTER_BUTTON + (filters.prepared === false ? ' active' : '')}
        aria-pressed={filters.prepared === false} onClick={() => choose('prepared', false)}>Não preparadas</button>
    </>}
  </div>;
}

import { useTabPanelAttributes, useTabPanelActive } from '../components/TidyPersistentTab';
import { applyCustomSections, appendGlobalSections } from '../features/custom-item-sections';
import { SectionAssignmentAction } from '../components/SectionAssignmentAction';
import { RowActionsColumn } from '../components/RowActionsColumn';
import { resolveRowActions, getRowActionWidthRems, FEATURE_ROW_ACTIONS } from '../features/row-actions';
import { SheetPins } from '../components/SheetPins';
import { useRef, useState } from 'react';
import { FEATURE_CATEGORIES, featureCategory, featureActivityRows, progressionForFeatureSection, type FeatureCategory } from '../features/feature-presentation';
import { humanizeId } from '../labels';
import { FavoriteAction, ItemsActionBar, TidyItemRow, TidyItemTable, matchesItem, sortItems, useItemTableControls, type ItemTableControls, type ItemColumn } from '../components/TidyItemTable';
import type { TidyCharacterContext } from '../types';
type Feature = TidyCharacterContext['sheet']['features'][number];
const ACTIVITY_COLUMNS: readonly ItemColumn[] = [
  { key: 'activation', label: 'Ativação', widthRems: 5, priority: 2 },
  { key: 'uses', label: 'Usos', widthRems: 4, priority: 3 },
  { key: 'cost', label: 'Custo', widthRems: 5, priority: 1 },
];
export function featureSections(ctx: TidyCharacterContext, controls: ItemTableControls, category: FeatureCategory | 'all' = 'all') {
  const grouped = new Map<string, { key: string; title: string; rows: Feature[] }>();
  for (const entry of ctx.sheet.features) {
    if (category !== 'all' && featureCategory(entry.source, ctx.sheet) !== category) continue;
    const key = 'feature:' + entry.source.id;
    const section = grouped.get(key) ?? { key, title: entry.source.name, rows: [] };
    section.rows.push(entry);
    grouped.set(key, section);
  }
  const priority = ctx.sheet.classes.flatMap(entry => entry.subclassId ? [entry.classId, entry.subclassId] : [entry.classId]);
  if (ctx.sheet.backgroundId) priority.push(ctx.sheet.backgroundId);
  if (ctx.sheet.speciesId) priority.push(ctx.sheet.speciesId);
  const rank = (key: string) => { const index = priority.indexOf(key.slice('feature:'.length)); return index < 0 ? Infinity : index; };
  return appendGlobalSections(applyCustomSections([...grouped.values()].sort((a,b) => rank(a.key) - rank(b.key)), 'feature', controls.customSections.assignments, entry => 'feature:' + entry.source.id + ':' + entry.feature.id).map(section => ({
    ...section, rows: sortItems(section.rows.filter(entry => matchesItem(controls.search, entry.feature.name, entry.source.name, section.title)), controls.sort, entry => entry.feature.name),
  })).filter(section=>section.rows.length),'feature',controls.emptyGlobalSections,category==='all'&&!controls.search.trim());
}
export function FeatureTables({ ctx, controls, sections }: { ctx: TidyCharacterContext; controls: ItemTableControls; sections: ReturnType<typeof featureSections> }) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const rowKeys = controls.actionKeys('feature', resolveRowActions(FEATURE_ROW_ACTIONS, undefined));
  const actionWidth = getRowActionWidthRems([undefined], () => rowKeys);
  return <>{controls.orderSections(sections).map(section => {
    const progression = controls.tab === 'features' && ctx.canEdit && ctx.unlocked && ctx.openProgression && ctx.slots.buildPanel
      ? progressionForFeatureSection(section, ctx.sheetView.progressionSources) : undefined;
    return <TidyItemTable key={section.key} sectionKey={section.key} title={section.title} rows={section.rows}
    headerEnd={progression && <button type="button" className="button button-borderless button-icon-only" title="Abrir progressão" aria-label={'Configurar ' + section.title} onClick={() => { if (ctx.canEdit && ctx.unlocked) ctx.openProgression?.(progression); }}><i className="fas fa-cog" aria-hidden="true" /></button>}
    controls={controls} actionWidthRems={actionWidth} renderRow={(entry, _visible, index) => {
      const favKey = 'feature:' + entry.source.id + ':' + entry.feature.id;
      const duplicate = section.rows.filter(row => row.source.id === entry.source.id && row.feature.id === entry.feature.id).length > 1;
      const key = duplicate ? favKey + ':' + index : favKey;
      const open = expanded.has(key);
      const toggle = () => setExpanded(previous => { const next = new Set(previous); if (next.has(key)) next.delete(key); else next.add(key); return next; });
      return <TidyItemRow key={key} id={key} kind="feat" name={entry.feature.name} icon="feature" subtitle={entry.source.name}
        expanded={open} onExpand={toggle} actionWidthRems={actionWidth} summary={entry.feature.description}
        actions={<RowActionsColumn keys={rowKeys} renderers={{
          section: () => <SectionAssignmentAction controls={controls} id={favKey} name={entry.feature.name} />,
          favorite: () => <FavoriteAction active={ctx.favorites.has(favKey)} toggle={() => ctx.toggleFavorite(favKey)} />,
          inspect: () => <button type="button" className="button button-borderless button-icon-only" aria-label="Abrir descrição no painel de detalhes" onClick={() => ctx.setDetail({ title: entry.feature.name, text: entry.feature.description })}><i className="fas fa-circle-info" /></button>,
        }} />} />;
    }} />; })}</>;
}
export function FeaturesTab({ ctx }: { ctx: TidyCharacterContext }) {
  const panel = useTabPanelAttributes('features');
  const panelActive = useTabPanelActive();
  const { sheet, canEdit, slots } = ctx;
  const controls = useItemTableControls(ctx.character.id, 'features', 'character', ctx.canEdit && ctx.unlocked);
  const [category, setCategory] = useState<FeatureCategory | 'all'>('all');
  const buildPanel = useRef<HTMLDivElement>(null);
  const sections = featureSections(ctx, controls, category);
  const activities = featureActivityRows(sheet.featureUses, sheet.resources, ctx.character.resourcesSpent).filter(row =>
    (category === 'all' || featureCategory(row.source, sheet) === category) && matchesItem(controls.search, row.name, row.source.name, row.activation ?? '', row.resource ?? ''));
  const activityKey = 'feature:host-activities';
  const availableCategories = new Set([...sheet.features.map(entry => featureCategory(entry.source, sheet)), ...featureActivityRows(sheet.featureUses, sheet.resources, ctx.character.resourcesSpent).map(row => featureCategory(row.source, sheet))]);
  const canBuild = controls.canConfigure && !!slots.buildPanel;
  const focusBuild = () => { if (canBuild && panelActive) { buildPanel.current?.scrollIntoView({ block: 'start' }); buildPanel.current?.focus(); } };
  const pending = sheet.pending ?? [];
  const issues = sheet.issues ?? [];
  return <div {...panel}>
    <ItemsActionBar controls={controls} sectionKeys={[...sections.map(section => section.key), ...(activities.length ? [activityKey] : [])]} configSections={[...featureSections(ctx, {...controls, search:''}).map(section => ({key:section.key,label:section.title})), ...(sheet.featureUses?.length ? [{ key: activityKey, label: 'Atividades de características' }] : [])]} placeholder="Filtrar características e talentos…">
      <select className="flexshrink" aria-label="Origem das características" value={category} onChange={event => { const next = FEATURE_CATEGORIES.find(entry => entry.key === event.target.value); setCategory(next?.key ?? 'all'); }}>
        <option value="all">Todas as origens</option>
        {FEATURE_CATEGORIES.filter(entry => availableCategories.has(entry.key) || category === entry.key).map(entry => <option key={entry.key} value={entry.key}>{entry.label}</option>)}
      </select>
    </ItemsActionBar>
    <div className="tab-content">
        <SheetPins ctx={ctx} tab="features" search={controls.search} />
        {/* Pending Choices & Issues */}
        {!canBuild && (pending.length > 0 || issues.length > 0) && (
          <div className="tidy5e-embedded-panel">
            {pending.length > 0 && (
              <>
                <h4 className="font-title-small color-text-gold">Escolhas pendentes</h4>
                <ul className="unlist">
                  {pending.map((p, i) => (
                    <li key={i} className="font-default-small">
                      {p.source.name}: {humanizeId(p.choiceId)} ({p.count})
                    </li>
                  ))}
                </ul>
              </>
            )}
            {issues.map((issue, i) => (
              <p key={i} className={issue.severity === 'error' ? 'error' : 'color-text-lighter font-default-small'}>
                {issue.message}
              </p>
            ))}
          </div>
        )}

        {/* Build / Level-up Panel (projeto_rpg derived choices) */}
        {canBuild && slots.buildPanel && (
          <div className="tidy5e-embedded-panel" ref={buildPanel} tabIndex={-1} aria-label="Progressão do personagem">
            {slots.buildPanel({ ctx, progressionRequest: panelActive ? ctx.progressionRequest : undefined, onProgressionRequestHandled: ctx.onProgressionRequestHandled, panelActive })}
          </div>
        )}


      <div className="tidy-table-container">
        {sections.length > 0 && <FeatureTables ctx={ctx} controls={controls} sections={sections} />}
        {activities.length > 0 && <TidyItemTable sectionKey={activityKey} title="Atividades de características" rows={activities} controls={controls} columns={ACTIVITY_COLUMNS}
          headerEnd={canEdit && slots.featureUses && ctx.selectTab && <button type="button" className="button button-borderless button-icon-only" title="Abrir ações do Host" aria-label="Abrir ações do Host" onClick={() => ctx.selectTab?.('actions')}><i className="fas fa-bolt" aria-hidden="true" /></button>}
          renderRow={(row, columns) => <TidyItemRow key={row.id} id={row.id} kind="feat" name={row.name} icon="feature"
            subtitle={[row.source.name, row.activation].filter(Boolean).join(' · ')} columns={columns}
            cell={key => key === 'activation' ? row.activation ?? '—' : key === 'uses' ? <span className="inline-uses" title={row.resource ?? 'Recurso não informado'}>{row.balance ?? '—'}</span> : row.costLabel ?? '—'} />} />}
        {!sections.length && !activities.length && <div className="features-empty empty-state-container">Nenhuma característica encontrada.{canBuild && !controls.search.trim() && category === 'all' && <button type="button" className="button button-tertiary" onClick={focusBuild}><i className="fas fa-plus" aria-hidden="true" /> Abrir progressão</button>}</div>}
      </div>
      {canBuild && <div className="sheet-footer flexrow features-footer"><div className="footer-content-right flexrow">
        <button type="button" className="button button-primary flexshrink" onClick={focusBuild}><i className="fas fa-book-atlas" aria-hidden="true" /> Progressão</button>
      </div></div>}
    </div>
  </div>;
}

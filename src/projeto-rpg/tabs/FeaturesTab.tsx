import { useTabPanelAttributes, useTabPanelActive } from '../components/TidyPersistentTab';
import { applyCustomSections } from '../features/custom-item-sections';
import { SectionAssignmentAction } from '../components/SectionAssignmentAction';
import { RowActionsColumn } from '../components/RowActionsColumn';
import { resolveRowActions, getRowActionWidthRems, FEATURE_ROW_ACTIONS } from '../features/row-actions';
import { SheetPins } from '../components/SheetPins';
import { useState } from 'react';
import { humanizeId } from '../labels';
import { FavoriteAction, ItemsActionBar, TidyItemRow, TidyItemTable, matchesItem, sortItems, useItemTableControls, type ItemTableControls } from '../components/TidyItemTable';
import type { TidyCharacterContext } from '../types';
type Feature = TidyCharacterContext['sheet']['features'][number];
export function featureSections(ctx: TidyCharacterContext, controls: ItemTableControls) {
  const grouped = new Map<string, { key: string; title: string; rows: Feature[] }>();
  for (const entry of ctx.sheet.features) {
    const key = 'feature:' + entry.source.id;
    const section = grouped.get(key) ?? { key, title: entry.source.name, rows: [] };
    section.rows.push(entry);
    grouped.set(key, section);
  }
  const priority = ctx.sheet.classes.flatMap(entry => entry.subclassId ? [entry.classId, entry.subclassId] : [entry.classId]);
  if (ctx.sheet.backgroundId) priority.push(ctx.sheet.backgroundId);
  if (ctx.sheet.speciesId) priority.push(ctx.sheet.speciesId);
  const rank = (key: string) => { const index = priority.indexOf(key.slice('feature:'.length)); return index < 0 ? Infinity : index; };
  return applyCustomSections([...grouped.values()].sort((a,b) => rank(a.key) - rank(b.key)), 'feature', controls.customSections.assignments, entry => 'feature:' + entry.source.id + ':' + entry.feature.id).map(section => ({
    ...section, rows: sortItems(section.rows.filter(entry => matchesItem(controls.search, entry.feature.name, entry.source.name, section.title)), controls.sort, entry => entry.feature.name),
  })).filter(section=>section.rows.length);
}
export function FeatureTables({ ctx, controls, sections }: { ctx: TidyCharacterContext; controls: ItemTableControls; sections: ReturnType<typeof featureSections> }) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const rowKeys = controls.actionKeys('feature', resolveRowActions(FEATURE_ROW_ACTIONS, undefined));
  const actionWidth = getRowActionWidthRems([undefined], () => rowKeys);
  return <>{controls.orderSections(sections).map(section => <TidyItemTable key={section.key} sectionKey={section.key} title={section.title} rows={section.rows}
    controls={controls} actionWidthRems={actionWidth} renderRow={(entry, _visible, index) => {
      const favKey = 'feature:' + entry.source.id + ':' + entry.feature.id;
      const key = favKey + ':' + index;
      const open = expanded.has(key);
      const toggle = () => setExpanded(previous => { const next = new Set(previous); if (next.has(key)) next.delete(key); else next.add(key); return next; });
      return <TidyItemRow key={key} id={key} kind="feat" name={entry.feature.name} icon="feature" subtitle={entry.source.name}
        expanded={open} onExpand={toggle} actionWidthRems={actionWidth} summary={entry.feature.description}
        actions={<RowActionsColumn keys={rowKeys} renderers={{
          section: () => <SectionAssignmentAction controls={controls} id={favKey} name={entry.feature.name} />,
          favorite: () => <FavoriteAction active={ctx.favorites.has(favKey)} toggle={() => ctx.toggleFavorite(favKey)} />,
          inspect: () => <button type="button" className="button button-borderless button-icon-only" aria-label="Abrir descrição no painel de detalhes" onClick={() => ctx.setDetail({ title: entry.feature.name, text: entry.feature.description })}><i className="fas fa-circle-info" /></button>,
        }} />} />;
    }} />)}</>;
}
export function FeaturesTab({ ctx }: { ctx: TidyCharacterContext }) {
  const panel = useTabPanelAttributes('features');
  const panelActive = useTabPanelActive();
  const { sheet, canEdit, slots } = ctx;
  const controls = useItemTableControls(ctx.character.id, 'features');
  const sections = featureSections(ctx, controls);
  const pending = sheet.pending ?? [];
  const issues = sheet.issues ?? [];
  return <div {...panel}>
    <ItemsActionBar controls={controls} sectionKeys={sections.map(section => section.key)} configSections={featureSections(ctx, {...controls, search:''}).map(section => ({key:section.key,label:section.title}))} placeholder="Filtrar características e talentos…" />
    <div className="tab-content">
        <SheetPins ctx={ctx} tab="features" search={controls.search} />
        {/* Pending Choices & Issues */}
        {!canEdit && (pending.length > 0 || issues.length > 0) && (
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
        {canEdit && slots.buildPanel && (
          <div className="tidy5e-embedded-panel">
            {slots.buildPanel({ ctx, progressionRequest: panelActive ? ctx.progressionRequest : undefined, onProgressionRequestHandled: ctx.onProgressionRequestHandled, panelActive })}
          </div>
        )}


      <div className="tidy-table-container">
        {sections.length ? <FeatureTables ctx={ctx} controls={controls} sections={sections} /> : <div className="features-empty empty-state-container">Nenhuma característica encontrada.</div>}
      </div>
    </div>
  </div>;
}

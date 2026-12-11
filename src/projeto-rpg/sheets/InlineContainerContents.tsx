import { useState } from 'react';
import type { TidyContainerItem } from '../host-api';
import { TidyItemRow, TidyItemTable, useItemTableControls } from '../components/TidyItemTable';
import { ContainerCapacityBar } from '../components/ContainerCapacityBar';
import { capacityPresentation } from './container-capacity';
import { containerInventorySections, containerInventoryColumns, containerItemValue, inlineContainerStatus } from './container-inventory';
import { humanizeId } from '../labels';

export function NestedCapacityCell({ item, column }: { item: TidyContainerItem; column: string }) {
  const capacity = item.containerContents?.capacity;
  const display = capacity ? capacityPresentation(capacity) : undefined;
  if (column === 'capacityTracker') return <div className="inline-container-capacity-tracker"><span className="label" title={display?.label}>{display?.label ?? '—'}</span></div>;
  if (column === 'capacityBar') return <div className="inline-container-capacity-bar flexrow">{capacity && display ? <ContainerCapacityBar capacity={capacity} showTracker={false}/> : <span className="color-text-lighter">—</span>}</div>;
  return <span className="font-data-medium">{containerItemValue(item,column)}</span>;
}

/** Read-only inline projection. Root-only host mutation callbacks cannot safely
 * target nested documents, so no nested mutation or navigation is invented. */
export function InlineContainerContents({ item, ancestors, siblings }: { item: TidyContainerItem; ancestors: readonly string[]; siblings: readonly TidyContainerItem[] }) {
  const status = inlineContainerStatus(item, ancestors, siblings);
  if (status !== 'available') return <div className="empty-container color-text-lighter">{status === 'invalid' ? 'Referência de recipiente inválida ou limite de profundidade atingido.' : 'Conteúdo não informado pelo Host.'}</div>;
  return <InlineInventory key={JSON.stringify([...ancestors,item.id])} items={item.containerContents?.items ?? []} path={[...ancestors,item.id]}/>;
}
function InlineInventory({ items, path }: { items: readonly TidyContainerItem[]; path: readonly string[] }) {
  const controls = useItemTableControls(JSON.stringify(path), 'contents');
  const [expanded,setExpanded] = useState<ReadonlySet<string>>(new Set());
  const sections=containerInventorySections(items);
  return <div className="inline-content-view full-height" data-tidy-container-id={path[path.length-1]}>
    <div role="region" aria-label="Conteúdo interno" className="flex-column extra-small-gap flex-1 inline-container-view">
      {!items.length && <div className="empty-container"><span className="empty-container-text">O recipiente está vazio.</span></div>}
      {controls.orderSections(sections).map(section=><TidyItemTable key={section.key} sectionKey={section.key} title={section.label} rows={section.rows} columns={containerInventoryColumns(section.kind)} controls={controls}
        renderRow={(row,columns,index)=>{
          const key=JSON.stringify([row.id,index]);
          const open=expanded.has(key);
          const nested=section.kind==='container';
          const valid=inlineContainerStatus(row,path,items)!=='invalid';
          return <TidyItemRow key={key} id={row.id} kind={row.kind??'other'} name={row.name} icon={section.icon}
            subtitle={[row.kind ? humanizeId(row.kind) : undefined,row.rarity].filter(Boolean).join(' · ')}
            {...(row.equipped === undefined ? {} : {equipped:row.equipped})}
            columns={columns} cell={column=>valid ? <NestedCapacityCell item={row} column={column}/> : <span>—</span>}
            expanded={open} onExpand={()=>setExpanded(previous=>{const next=new Set(previous);if(next.has(key))next.delete(key);else next.add(key);return next;})}
            summary={<span>Quantidade: {containerItemValue(row,'quantity')} · Peso: {containerItemValue(row,'weight')}{nested && valid && row.containerContents?.capacity ? ' · '+(capacityPresentation(row.containerContents.capacity)?.label??'—') : ''}</span>}
            afterRow={open && nested && <InlineContainerContents item={row} ancestors={path} siblings={items}/>}/>;
        }}/>)}
    </div>
  </div>;
}

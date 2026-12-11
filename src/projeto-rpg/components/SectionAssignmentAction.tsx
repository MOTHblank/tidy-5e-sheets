import {cancelTidyDrags} from '../features/drag-lifecycle';
import { SECTION_ASSIGNMENT_MIME, assignmentDomain } from '../features/section-assignment-drag';
import { useTabPanelActive } from './TidyPersistentTab';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SectionSelectorDialog } from '../applications/Dialogs';
import { assignedSection } from '../features/custom-item-sections';
import type { TidyTheme } from '../types';
import type { ItemTableControls } from './TidyItemTable';

export function SectionAssignmentAction({ controls, id, name }: {controls:ItemTableControls;id:string;name:string}) {
  const [open,setOpen] = useState(false);
  const active=useTabPanelActive();
  const button=useRef<HTMLButtonElement>(null);
  const start=useRef<{id:string;scopeKey:string;previous:string|undefined}|null>(null);
  const latest=useRef({controls,id,active});
  latest.current={controls,id,active};
  const cancelDrag=()=>{
    const ref=latest.current.controls.sectionDrag;
    if(ref.current?.source===button.current){ref.current=null;cancelTidyDrags();}
  };
  useEffect(()=>{const source=button.current;return ()=>{
    if(controls.sectionDrag.current?.source===source){controls.sectionDrag.current=null;cancelTidyDrags();}
  };},[controls.sectionDrag,controls.customSections.scopeKey,id]);
  useEffect(()=>{if(!active){cancelDrag();setOpen(false);}},[active]);
  const [initialTheme,setInitialTheme] = useState<TidyTheme>();
  const current = assignedSection(controls.customSections.assignments,id);
  const sections = [...new Set([...Object.values(controls.customSections.assignments),...controls.globalSectionNames].map(value=>value.trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  return <>
    <button ref={button} type="button" className="button button-borderless button-icon-only" aria-label={'Escolher seção: '+name} title="Escolher seção (arraste para uma seção personalizada)" draggable={active&&!!assignmentDomain(id)} disabled={!active}
      onDragStart={event=>{
        const now=latest.current;
        if(!now.active||now.id!==id||now.controls.customSections.scopeKey!==controls.customSections.scopeKey||!assignmentDomain(id)){event.preventDefault();return;}
        event.stopPropagation();
        now.controls.sectionDrag.current={scopeKey:now.controls.customSections.scopeKey,id,previous:assignedSection(now.controls.customSections.assignments,id),source:event.currentTarget};
        event.dataTransfer.effectAllowed='move';event.dataTransfer.setData(SECTION_ASSIGNMENT_MIME,id);
      }}
      onDragEnd={cancelDrag} onClick={event=>{
      const sheet = event.currentTarget.closest('.tidy5e-sheet.application.quadrone');
      setInitialTheme(sheet?.classList.contains('theme-light') ? 'theme-light' : sheet?.classList.contains('theme-dark') ? 'theme-dark' : undefined);
      start.current={id,scopeKey:controls.customSections.scopeKey,previous:current};
      setOpen(true);
    }}><i className="fas fa-folder-open" /></button>
    {active && open && typeof document !== 'undefined' && createPortal(<SectionSelectorDialog itemName={name} currentSection={current} availableSections={sections} initialTheme={initialTheme} onSelectSection={value=>{
      const now=latest.current,expected=start.current;
      if(now.active&&expected&&expected.id===now.id&&expected.scopeKey===now.controls.customSections.scopeKey)now.controls.customSections.assignIfCurrent(now.id,expected.previous,value?.trim()||null);
    }} onClose={()=>{start.current=null;setOpen(false);}} />,document.body)}
  </>;
}

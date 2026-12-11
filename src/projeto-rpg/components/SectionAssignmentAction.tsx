import { useState } from 'react';
import { createPortal } from 'react-dom';
import { SectionSelectorDialog } from '../applications/Dialogs';
import { assignedSection } from '../features/custom-item-sections';
import type { TidyTheme } from '../types';
import type { ItemTableControls } from './TidyItemTable';

export function SectionAssignmentAction({ controls, id, name }: {controls:ItemTableControls;id:string;name:string}) {
  const [open,setOpen] = useState(false);
  const [initialTheme,setInitialTheme] = useState<TidyTheme>();
  const current = assignedSection(controls.customSections.assignments,id);
  const sections = [...new Set(Object.values(controls.customSections.assignments).map(value=>value.trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  return <>
    <button type="button" className="button button-borderless button-icon-only" aria-label={'Escolher seção: '+name} title="Escolher seção" onClick={event=>{
      const sheet = event.currentTarget.closest('.tidy5e-sheet.application.quadrone');
      setInitialTheme(sheet?.classList.contains('theme-light') ? 'theme-light' : sheet?.classList.contains('theme-dark') ? 'theme-dark' : undefined);
      setOpen(true);
    }}><i className="fas fa-folder-open" /></button>
    {open && typeof document !== 'undefined' && createPortal(<SectionSelectorDialog itemName={name} currentSection={current} availableSections={sections} initialTheme={initialTheme} onSelectSection={value=>controls.customSections.assignSection(id,value)} onClose={()=>setOpen(false)} />,document.body)}
  </>;
}

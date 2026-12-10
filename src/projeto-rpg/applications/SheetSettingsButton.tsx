import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { TidySheetSettingsDialog } from './SettingsDialogs';
import type { TidySheetSettingsDialogProps } from './SettingsDialogs';

export function SheetSettingsButton({onOpenChange,...props}: Omit<TidySheetSettingsDialogProps,'onClose'> & {onOpenChange?: (open:boolean)=>void}) {
  const button=useRef<HTMLButtonElement>(null);
  const layer=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    if(open)layer.current?.querySelector<HTMLElement>('button')?.focus();
  },[open]);
  const close=()=>{setOpen(false);onOpenChange?.(false);button.current?.focus();};
  return <>
    <button ref={button} type="button" className="header-control" aria-label="Configurações da ficha" title="Configurações da ficha" aria-haspopup="dialog" onClick={()=>{setOpen(true);onOpenChange?.(true);}}><i className="fas fa-cog" aria-hidden="true" /></button>
    {open&&button.current&&createPortal(<div ref={layer}><TidySheetSettingsDialog {...props} onClose={close}/></div>,button.current.ownerDocument.body)}
  </>;
}

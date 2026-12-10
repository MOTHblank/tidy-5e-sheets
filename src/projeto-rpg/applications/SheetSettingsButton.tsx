import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { TidySheetSettingsDialog } from './SettingsDialogs';
import type { TidySheetSettingsDialogProps } from './SettingsDialogs';

export function SheetSettingsButton({onOpenChange,requestedPane,...props}: Omit<TidySheetSettingsDialogProps,'onClose'> & {onOpenChange?: (open:boolean)=>void; requestedPane?: 'traits' | null}) {
  const button=useRef<HTMLButtonElement>(null);
  const layer=useRef<HTMLDivElement>(null);
  const [localOpen,setOpen]=useState(false);
  const opener=useRef<HTMLElement | null>(null);
  const open=localOpen || requestedPane === 'traits';
  useEffect(()=>{
    if (!open) return;
    const active=button.current?.ownerDocument.activeElement;
    opener.current=active instanceof HTMLElement ? active : button.current;
    layer.current?.querySelector<HTMLElement>('button')?.focus();
  },[open]);
  const close=()=>{setOpen(false);onOpenChange?.(false);const target=opener.current; if(target?.isConnected)target.focus();else button.current?.focus();};
  return <>
    <button ref={button} type="button" className="header-control" aria-label="Configurações da ficha" title="Configurações da ficha" aria-haspopup="dialog" onClick={()=>{setOpen(true);onOpenChange?.(true);}}><i className="fas fa-cog" aria-hidden="true" /></button>
    {open&&button.current&&createPortal(<div ref={layer}><TidySheetSettingsDialog {...props} initialPane={requestedPane ?? props.initialPane} onClose={close}/></div>,button.current.ownerDocument.body)}
  </>;
}

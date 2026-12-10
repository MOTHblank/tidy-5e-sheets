import type { TidyTheme } from '../types';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { useTidySetting } from '../settings/store';

/** DescriptionControls.svelte: plain text, without Foundry UUID or roll enrichment. */
export function DescriptionControls({ label, value, theme, active, onError, onEdit }: {
  label: string; value: string; theme: TidyTheme; active: boolean;
  onError: (error: string | null) => void; onEdit?: (() => void) | undefined;
}) {
  const { openMenu } = useTidyContextMenu();
  const [menusEnabled] = useTidySetting('useContextMenu');
  const copy = () => {
    if (!active || !value) return;
    onError(null);
    void Promise.resolve().then(() => navigator.clipboard.writeText(value)).catch(() => onError('Não foi possível copiar o texto.'));
  };
  const edit = () => { if (active) onEdit?.(); };
  const buttonClass = 'button button-borderless button-icon-only flexshrink';
  return <>
    {menusEnabled && <button type="button" className={buttonClass + ' menu'} aria-label={'Opções: ' + label} disabled={!active || (!value && !onEdit)}
      onClick={event => { if (active) openMenu(event, [
        ...(value ? [{ id: 'copy', label: 'Copiar texto', icon: 'fas fa-copy', onSelect: copy }] : []),
        ...(onEdit ? [{ id: 'edit', label: 'Editar', icon: 'fas fa-feather', onSelect: edit }] : []),
      ], theme); }}><i className="fa-solid fa-ellipsis-vertical fa-fw" aria-hidden="true" /></button>}
    <button type="button" className={buttonClass + ' copy'} aria-label={'Copiar: ' + label} disabled={!active || !value} onClick={copy}><i className="fa-solid fa-copy fa-fw" aria-hidden="true" /></button>
    {onEdit && <button type="button" className={buttonClass + ' edit'} aria-label={'Editar: ' + label} disabled={!active} onClick={edit}><i className="fa-solid fa-feather fa-fw" aria-hidden="true" /></button>}
  </>;
}

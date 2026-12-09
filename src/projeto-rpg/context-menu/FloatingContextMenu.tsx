import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useTidySettings } from '../settings/store';

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: string;
  group?: string;
  danger?: boolean;
  disabled?: boolean;
  visible?: boolean;
  onSelect: () => void;
}

interface OpenMenuState {
  x: number;
  y: number;
  items: readonly ContextMenuItem[];
  theme: 'theme-dark' | 'theme-light';
}

interface ContextMenuController {
  openMenu: (
    event: Pick<MouseEvent, 'clientX' | 'clientY' | 'preventDefault' | 'stopPropagation'> | ReactMouseEvent,
    items: readonly ContextMenuItem[],
    theme?: 'theme-dark' | 'theme-light',
  ) => void;
  closeMenu: () => void;
}

const ContextMenuContext = createContext<ContextMenuController | null>(null);
let activeMenuCloser: (() => void) | undefined;

/**
 * Floating Context Menu portal matching Tidy 5e Quadrone's `.floating-context-menu`.
 */
export function TidyContextMenuProvider({ children }: { children: ReactNode }) {
  const { useContextMenu: enabled } = useTidySettings();
  const previousFocus = useRef<HTMLElement | null>(null);
  const [menu, setMenu] = useState<OpenMenuState | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });
  const menuRef = useRef<HTMLDivElement | null>(null);

  const closeMenu: () => void = useCallback(() => {
    if (activeMenuCloser === closeMenu) activeMenuCloser = undefined;
    setMenu(null);
  }, []);

  const openMenu = useCallback<ContextMenuController['openMenu']>(
    (event, items, theme = 'theme-dark') => {
      if (!enabled) return;
      const visibleItems = items.filter((item) => item.visible !== false);
      if (visibleItems.length === 0) return;
      if (activeMenuCloser && activeMenuCloser !== closeMenu) activeMenuCloser();
      activeMenuCloser = closeMenu;
      previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      event.preventDefault();
      event.stopPropagation();
      setPos({ left: event.clientX, top: event.clientY });
      setMenu({ x: event.clientX, y: event.clientY, items: visibleItems, theme });
    },
    [enabled, closeMenu],
  );

  useLayoutEffect(() => {
    if (!menu || !menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
    const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
    setPos({
      left: Math.min(menu.x, maxLeft),
      top: Math.min(menu.y, maxTop),
    });
  }, [menu]);

  useEffect(() => {
    if (!enabled) closeMenu();
    return () => { if (activeMenuCloser === closeMenu) activeMenuCloser = undefined; };
  }, [enabled, closeMenu]);

  useEffect(() => {
    if (!menu) return;
    const onPointerDown = (e: PointerEvent): void => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    const onKeyDown = (e: KeyboardEvent): void => {
      if (activeMenuCloser !== closeMenu) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeMenu();
        previousFocus.current?.focus();
      } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        const buttons = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)') ?? []);
        if (!buttons.length) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        const index = buttons.findIndex((button) => button === document.activeElement);
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1
          : index === -1 ? (e.key === 'ArrowDown' ? 0 : buttons.length - 1)
          : (index + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next]?.focus();
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    menuRef.current?.querySelector<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)')?.focus();
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('scroll', closeMenu, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('scroll', closeMenu, true);
    };
  }, [menu, closeMenu]);

  // Group items preserving order
  const groups: { name: string | undefined; items: ContextMenuItem[] }[] = [];
  if (menu) {
    for (const item of menu.items) {
      const last = groups[groups.length - 1];
      if (last && last.name === item.group) {
        last.items.push(item);
      } else {
        groups.push({ name: item.group, items: [item] });
      }
    }
  }

  return (
    <ContextMenuContext.Provider value={{ openMenu, closeMenu }}>
      {children}
      {menu &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            className={`tidy5e-sheet floating-context-menu themed ${menu.theme}`}
            role="menu"
            style={{
              position: 'fixed',
              left: `${pos.left}px`,
              top: `${pos.top}px`,
              zIndex: 9999,
              minWidth: '12rem',
              padding: '0.3rem 0',
              borderRadius: '6px',
              background: menu.theme === 'theme-dark' ? '#1c1e24' : '#f5f1e8',
              border: '1px solid var(--t5e-color-gold, #9f9275)',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.55)',
            }}
          >
            <ul className="unlist context-items">
              {groups.map((group, gIdx) => (
                <li key={`${group.name ?? 'default'}-${gIdx}`} role="none">
                  {gIdx > 0 && (
                    <hr
                      style={{
                        border: 'none',
                        borderTop: '1px solid rgba(159, 146, 117, 0.28)',
                        margin: '0.25rem 0.5rem',
                      }}
                    />
                  )}
                  <ul className="unlist">
                    {group.items.map((item) => (
                      <li key={item.id} role="none">
                        <button
                          type="button"
                          role="menuitem"
                          disabled={item.disabled}
                          className={`unbutton context-item flexrow${item.danger ? ' danger' : ''}`}
                          style={{
                            width: '100%',
                            padding: '0.35rem 0.75rem',
                            gap: '0.5rem',
                            textAlign: 'left',
                            color: item.danger
                              ? '#ff8a8a'
                              : item.disabled
                                ? 'var(--t5e-color-text-disabled, #7a7a7a)'
                                : 'inherit',
                          }}
                          onClick={() => {
                            closeMenu();
                            previousFocus.current?.focus();
                            if (!item.disabled) item.onSelect();
                          }}
                        >
                          {item.icon && (
                            <i
                              className={item.icon}
                              style={{ width: '1rem', textAlign: 'center', opacity: 0.85 }}
                            />
                          )}
                          <span className="font-label-medium flex1">{item.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </ContextMenuContext.Provider>
  );
}

export function useTidyContextMenu(): ContextMenuController {
  const ctx = useContext(ContextMenuContext);
  if (!ctx) {
    return {
      openMenu: () => {},
      closeMenu: () => {},
    };
  }
  return ctx;
}

/** Reuse the owning provider when the sheet already has one. */
export function TidyContextMenuBoundary({ children }: { children: ReactNode }) {
  const existing = useContext(ContextMenuContext);
  return existing ? <>{children}</> : <TidyContextMenuProvider>{children}</TidyContextMenuProvider>;
}

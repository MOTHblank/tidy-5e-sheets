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

export function getContextMenuPosition(x: number, y: number, width: number, height: number, viewportWidth: number, viewportHeight: number) {
  const gap = 8;
  return {
    left: Math.max(gap, Math.min(x, viewportWidth - width - gap)),
    top: Math.max(gap, Math.min(y, viewportHeight - height - gap)),
  };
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
    const node = menuRef.current;
    const reposition = () => {
      const rect = node.getBoundingClientRect();
      const next = getContextMenuPosition(menu.x, menu.y, rect.width, rect.height, window.innerWidth, window.innerHeight);
      setPos((prev) => prev.left === next.left && prev.top === next.top ? prev : next);
    };
    reposition();
    window.addEventListener('resize', reposition);
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reposition);
    observer?.observe(node);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', reposition);
    };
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
      } else if (e.key === 'Tab') {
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
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return;
      closeMenu();
    };
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('scroll', onScroll, true);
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
              maxWidth: 'calc(100vw - 16px)',
              maxHeight: 'calc(100vh - 16px)',
            }}
          >
            <menu className="unlist context-items" role="presentation">
              {groups.map((group, gIdx) => (
                <li key={`${group.name ?? 'default'}-${gIdx}`} className="context-group" role="none">
                  <ol className="unlist" role="presentation">
                    {group.items.map((item) => (
                      <li key={item.id} role="none">
                        <button
                          type="button"
                          role="menuitem"
                          disabled={item.disabled}
                          className={`context-item${item.danger ? ' danger' : ''}`}
                          tabIndex={-1}
                          onClick={() => {
                            closeMenu();
                            previousFocus.current?.focus();
                            if (!item.disabled) item.onSelect();
                          }}
                        >
                          {item.icon && (
                            <i
                              className={item.icon}
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-label-medium flex1">{item.label}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </menu>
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

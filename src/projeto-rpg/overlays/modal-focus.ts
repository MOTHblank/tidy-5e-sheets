import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

const modalSelector = '[data-tidy-window][aria-modal="true"]';
const hiddenAncestor = '[hidden], [inert], [aria-hidden="true"]';

export function isModalFocusTarget(element: Element | null | undefined): element is HTMLElement {
  return !!element?.isConnected && typeof (element as HTMLElement).focus === 'function' &&
    !element.matches(':disabled') && !element.closest(hiddenAncestor) &&
    element.getClientRects().length > 0 && element.ownerDocument.defaultView?.getComputedStyle(element).visibility === 'visible';
}

function topModal(doc: Document) {
  return [...doc.querySelectorAll(modalSelector)].reverse().find(isModalFocusTarget);
}

export function canRestoreModalFocus(
  current: Element | null,
  body: HTMLElement,
  closing: HTMLElement,
  opener: HTMLElement,
  top?: HTMLElement,
): boolean {
  return (!current || current === body || closing.contains(current)) &&
    (!top || top === closing || top.contains(opener));
}

/** Apply only to standalone modals; floating windows remain Host-managed. */
export function useModalFocus(root: RefObject<HTMLDivElement | null>, enabled: boolean) {
  // A child may autofocus during commit, before the modal's layout effect runs.
  const [preCommitFocus] = useState(() => enabled && typeof document !== 'undefined' ? document.activeElement : null);
  const generation = useRef(0);

  useLayoutEffect(() => {
    const modal = root.current;
    if (!enabled || !modal) return;
    const doc = modal.ownerDocument;
    const current = doc.activeElement;
    const candidate = modal.contains(current) ? preCommitFocus : current;
    const opener = isModalFocusTarget(candidate) && candidate !== doc.body &&
      candidate.ownerDocument === doc && !modal.contains(candidate) ? candidate : undefined;
    const session = ++generation.current;

    if (!modal.contains(current) && !doc.querySelector('dialog:modal') && topModal(doc) === modal) {
      modal.focus({ preventScroll: true });
    }

    return () => {
      if (!opener) return;
      queueMicrotask(() => {
        if (session !== generation.current || doc.querySelector('dialog:modal') || !isModalFocusTarget(opener)) return;
        if (canRestoreModalFocus(doc.activeElement, doc.body, modal, opener, topModal(doc))) {
          opener.focus({ preventScroll: true });
        }
      });
    };
  }, [root, enabled, preCommitFocus]);
}

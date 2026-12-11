import type { ComponentPropsWithoutRef } from 'react';
import { TidyTooltip } from './TooltipPortal';

type Props = ComponentPropsWithoutRef<'button'>;

/** Attach the existing Quadrone tooltip to the native button, without a layout wrapper.
 * An explicit title takes precedence over the accessible action label.
 * Disabled native controls retain a title as a best-effort hover fallback.
 */
export function TooltipButton({
  title, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props
}: Props) {
  const label = (title ?? props['aria-label'])?.trim();
  return <TidyTooltip content={label} disabled={!label || props.disabled}
    renderTrigger={trigger => <button {...props} {...trigger}
      title={props.disabled ? label : undefined}
      aria-describedby={[props['aria-describedby'], trigger['aria-describedby']].filter(Boolean).join(' ') || undefined}
      onMouseEnter={event => { onMouseEnter?.(event); trigger.onMouseEnter?.(event); }}
      onMouseLeave={event => { onMouseLeave?.(event); trigger.onMouseLeave?.(event); }}
      onFocus={event => { onFocus?.(event); trigger.onFocus?.(event); }}
      onBlur={event => { onBlur?.(event); trigger.onBlur?.(event); }}
    />}
  />;
}

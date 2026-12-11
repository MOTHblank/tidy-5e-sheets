import { type ComponentPropsWithoutRef, type RefObject } from 'react';
type Props = ComponentPropsWithoutRef<'button'> & {
    ref?: RefObject<HTMLButtonElement | null>;
};
/** Attach the existing Quadrone tooltip to the native button, without a layout wrapper.
 * An explicit title takes precedence over the accessible action label.
 * Disabled native controls retain a title as a best-effort hover fallback.
 */
export declare function TooltipButton({ title, ref, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }: Props): import("react").JSX.Element;
export {};

import { type ReactNode } from 'react';
import type { PortraitShape } from '../types';
interface Props {
    src: string | null;
    name: string;
    shape: PortraitShape;
    /** Use explicit media metadata for opaque asset URLs when supplied by the host. */
    isVideo?: boolean;
    dead?: boolean;
    showDeathSaves?: boolean;
    onEdit?: () => void;
    onRemove?: () => void;
    onShapeChange?: (shape: PortraitShape) => void;
    placeholderIcon?: string;
    children?: ReactNode;
}
/** React counterpart of Quadrone ActorPortrait.svelte. Foundry's ImagePopout
 * is replaced by a native dialog; the host remains responsible for media assets.
 */
export declare function TidyActorPortrait({ src, name, shape, isVideo, dead, showDeathSaves, onEdit, onRemove, onShapeChange, placeholderIcon, children, }: Props): import("react").JSX.Element;
export {};

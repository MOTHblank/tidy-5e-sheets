type ActorSidebarType = 'character' | 'npc' | 'vehicle';
/** The upstream preference is per actor type and selected primary tab, not
 * per actor document. The existing scoped store supplies campaign/user isolation. */
export declare function useActorSidebarPreference(actorType: ActorSidebarType, tabId: string): {
    expanded: boolean;
    toggle: () => void;
};
/** Shared Quadrone sidebar-toggle markup; native buttons provide Enter/Space. */
export declare function ActorSidebarToggle({ expanded, onToggle }: {
    expanded: boolean;
    onToggle: () => void;
}): import("react").JSX.Element;
export {};

# Quadrone character sheet fidelity

Reference: [pinned upstream character sheet](https://github.com/kgar/foundry-vtt-tidy-5e-sheets/blob/f4e01c7daae07fd1c2fd3b0f3bcf578914a75835/src/sheets/quadrone/actor/CharacterSheet.svelte) and native table and quantity tracker styles at the same commit. The projeto_rpg integration branch is the runtime target. Compare matching character state and use Host-authoritative controls; do not extrapolate complete visual parity from source or invent unsupported mechanics.

## Pass 1: action workspace and inventory rows

Compared Actions, Inventory and Attributes in Electron using the Host's level-5 dwarf fighter fixture. The native table makes names a leading label beside the icon; the VTT's reset was centering them. Inventory quantity wrapped between its buttons, and the Host's full-width next-roll hint forced its own line, pinning the whole toolbar above an already short action list.

- Align names and subtitles next to the icon without changing row actions or columns.
- Keep the quantity readout and stepper on one line in both the table and fallback summary.
- Put the compact Host toolbar inside the Actions scroll region, keeping action filters above it and retaining the same target, roll mode, secret roll and optional controls.

On the 920px sheet used in the Electron fixture, the basic toolbar dropped from 106px to 58px; before/after screenshots verified leading labels and single-line quantities. Also checked frontend navigation/rendering at 742px. The Host regression exercises expanding an attack and changing an exact inventory quantity. No protocol or rules change.

## Next passes

1. **Narrow workspace and header hierarchy.** At 742px, the expanded sidebar still occupies about 276px and the Actions search field hardly fits. Compare pinned upstream sidebar and header breakpoint behavior; give search and labels usable room while preserving a deliberate per-tab sidebar choice. Recheck 740px and below, high zoom, keyboard tab navigation and long localized labels.
2. **Actions and spells organization.** Compare sections and row hierarchy per class/character, including prepared vs always-prepared/unprepared spell filters, on-turn attacks vs reactions, and a visibly identifiable selected target. Validate attacks/spells through real Host intents. Expose activation details only when the Host projection supports them.
3. **Attributes, editing and visual finish.** Compare portrait, vitals, traits and progression controls for martial and spellcaster fixtures in light/dark and play/edit modes and verify repeated updates do not lose focus or drafts. Keep VTT-specific controls where supported, but lay them out around the core Quadrone sheet rather than over it.

## Pass 2: narrow action filters and search

The open Foundry actor used the stock D&D 5e sheet, not Tidy, so it was not used as a Quadrone visual comparator. Instead this change follows pinned upstream `shared/ItemsActionBar.svelte` and `components/action-bar.css`: filters use full labels at regular widths and shorter labels when their action bar (not the application viewport) is below 30rem. The React buttons retain full spoken names, keyboard activation and pressed states. Search has a usable minimum width and controls can wrap at smaller widths without changing their order. Sidebar expansion remains the viewer's existing per-tab choice.

The VTT test opens a 742px character sheet with the sidebar left open; it checks the abbreviated label, search width, keyboard selection and the filtered attack. This does not yet cover the visual parity of the header or portraits.

### Live Foundry follow-up

After Tidy was enabled, the visible Foundry Quadrone character sheet at regular and compact widths confirmed the top identity/vitals grid and horizontal tabs. The installed sheet is a visual reference; code contracts still use the pinned commit. Comparing it with the VTT screenshots shows a concrete next header gap: the VTT supplies a default round mask, while the pinned upstream `src/theme/theme.ts` defaults to `transparent` and the Foundry reference showed rectangular artwork without a forced round crop. Match the default fallback, keep explicit portrait overrides, and test an actual portrait as well as the no-image placeholder. Do not treat user-selected theme colors, character data or different window sizes as regressions.

The [Host branch](https://github.com/MOTHblank/projeto_rpg/commit/df06eca5eb96e4b93a145b3700fa6a20fcb3e00e) pins the compact-controls build. A frozen install, byte-for-byte package comparison and headless Electron layout/keyboard regression passed. No protocol or release changes.

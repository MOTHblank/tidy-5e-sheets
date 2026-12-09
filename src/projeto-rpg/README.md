# Tidy 5e Sheets — `projeto_rpg` Adaptation

This directory adapts **Tidy 5e Sheets (Quadrone)** for [projeto_rpg](https://github.com/Leoz-v/projeto_rpg), keeping **100% of Tidy 5e's visuals and layout** (`src/css/` + `public/images/` + `public/fonts/`) while replacing **100% of Foundry VTT's runtime and API** with `projeto_rpg`'s derived sheet & `Intent` IPC architecture.

## Architecture

| Tidy 5e (Foundry VTT) | `projeto_rpg` Replacement | Status |
| --- | --- | --- |
| `Tidy5eSheetsApi` (`src/api/Tidy5eSheetsApi.ts`) | `ProjetoRpgTidyApi` (`src/projeto-rpg/ProjetoRpgTidyApi.ts`) | Implemented (+ STUBs for Foundry-only APIs) |
| `FoundryAdapter` (`src/foundry/foundry-adapter.ts`) | `FoundryBridgeAdapter` (`src/projeto-rpg/FoundryBridgeAdapter.ts`) | Implemented (+ STUBs for Foundry-only dialogs) |
| `game` / `foundry` / `Hooks` globals | `ProjetoRpgHostBridge` (`src/projeto-rpg/host-api.ts` → `window.vtt`) | Implemented |
| `CharacterSheet.svelte` + Quadrone tabs | `TidyCharacterSheet.tsx`, `TidyHeader.tsx`, `TidySidebar.tsx`, `tabs/*.tsx` | Implemented (Character Sheet) |
| Foundry ApplicationV2 layout + FA Pro | `src/css/foundry-bridge.css` + Font Awesome Free fallbacks | Implemented |
| Foundry `systems/dnd5e` coin icons | Inline SVG coins in `src/css/sheets/forms.css` | Implemented |

## Explicit `TODO` / `STUB` Items (Awaiting `projeto_rpg` Protocol Support)

- **Maximum HP**: NPC sheets edit their selected token via `hp.change` (`max`); character sheets create removable GM `flat_bonus` adjustments targeting `hp_max` rather than editing derived stats directly. Each character maximum edit adds an adjustment that can be removed from Effects. NPC vitals use the host's `max - damage` representation and support older bridges supplying `current`.
- **Raw Ability Checks (`rollAbilityCheck`)**: `SheetRollTarget` does not yet include `kind: 'ability'`; currently falls back to `dice.roll` (`1d20+mod`).
- **Heroic Inspiration**: implemented through `heroic.set`; `toggleHeroicInspirationStub` is a deprecated compatibility alias.
- **Character Portrait**: resolves from `SessionCharacter.portrait` (`vtt-asset://...`, falling back to any linked map token's `image`); clicking the portrait on the character sheet opens the image picker and updates the character portrait and linked map tokens.
- **Biography & Personality tab**: fully interactive Quadrone layout persisted locally in `localStorage` until `character.biography` is added to the protocol.
- **Favorites / Pins & Encumbrance**: favorites persist in `localStorage`; encumbrance bar awaits carried weight exposure on `DerivedSheet`.
- **Additional sheets**: NPC, item, container, group, encounter and vehicle components are implemented; host integration and authoritative data models vary by sheet type.

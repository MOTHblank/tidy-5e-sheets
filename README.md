# Tidy 5e Sheets — projeto_rpg Adaptation

This repository contains a project-specific adaptation of **Tidy 5e Sheets** for use in [**projeto_rpg**](https://github.com/Leoz-v/projeto_rpg), a standalone desktop virtual tabletop for D&D 5e.

The goal is to bring the useful presentation, layout, and interaction ideas from Tidy 5e Sheets into projeto_rpg's own character and game-management experience. This repository is maintained for that integration target; it is not intended to be a general-purpose Foundry VTT module or an independent character-sheet application.

## Target application

[**Leoz-v/projeto_rpg**](https://github.com/Leoz-v/projeto_rpg) is the host application and the source of truth for runtime behavior, game data, and rules.

Its relevant architecture includes:

- **Electron desktop application** with a React and TypeScript renderer.
- **Dedicated rules engine** in `packages/rules-engine`, responsible for deriving character sheets from character choices and resolving game rules.
- **Typed IPC and session state** connecting the renderer to the main process and the multiplayer Host.
- **PixiJS map interface**, with both 2D and 3D map rendering.

The adaptation must fit this architecture instead of introducing a parallel application model.

## Adaptation goals

The work focuses on translating Tidy's sheet experience into the host application's native components and data contracts.

Areas that may be adapted include:

- Character-sheet layout, information hierarchy, and navigation.
- Clear presentation of abilities, defenses, skills, proficiencies, resources, and derived statistics.
- Inventory, equipment, item details, and spell presentation.
- Readable feature descriptions and contextual actions.
- Consistent visual behavior across character and other supported sheet views.

The exact scope of each feature depends on what projeto_rpg's data model and rules engine support. A Tidy feature should not be copied blindly when it conflicts with the host application's design or rules.

## Integration principles

1. **The host application owns the rules.** Character values are derived by projeto_rpg's `rules-engine`. Sheet UI code must display and interact with those results rather than reimplementing D&D calculations.
2. **Use native application data contracts.** Integrations should consume the typed view models and IPC/session interfaces exposed by projeto_rpg.
3. **Keep the UI native to the host.** The target renderer is React + TypeScript. Tidy's Svelte components and styling are references and source material to adapt, not a requirement to embed a second UI framework.
4. **Replace Foundry-specific behavior.** Foundry document APIs, globals, hooks, sheet registration, and module lifecycle assumptions must be translated into projeto_rpg's own state and interaction model.
5. **Avoid parallel sources of truth.** Character choices, inventory, effects, and session changes must continue to follow the host application's rules and Host-authoritative session flow.
6. **Prefer focused adaptations.** Reuse the parts of Tidy that improve the experience, but do not carry over unrelated Foundry functionality or dependencies merely for feature parity.

## Current repository status

This codebase retains substantial parts of the upstream Tidy 5e Sheets implementation, including its Svelte 5 components, Vite build setup, and Foundry-oriented entry points and development proxy.

That inherited implementation is **not, by itself, a native integration with projeto_rpg**. Treat it as the starting point and reference material for the adaptation. Features should be considered integrated only when they use projeto_rpg's own rendering stack, data contracts, and rules flow.

In particular:

- This repository is not installed into Foundry as the intended deployment path.
- Running the inherited development setup does not launch projeto_rpg.
- Not every feature available in upstream Tidy 5e Sheets is expected to be ported.
- The target application's current implementation and architecture take precedence over assumptions inherited from Foundry.

## Development

The current source still uses the inherited Svelte/Vite toolchain.

Prerequisites:

- Node.js LTS
- npm

Install dependencies:

```bash
npm install
```

Available checks and build:

```bash
npm run check
npm run build
```

The existing `npm run dev` workflow is still configured around a Foundry development server at `http://localhost:30000` and proxies through Vite on port `30001`. It is part of the inherited setup, not a development launcher for projeto_rpg. The native integration should ultimately be developed and exercised through the host application's workflow.

For the host application's requirements, setup, scripts, and contribution conventions, see the [projeto_rpg README](https://github.com/Leoz-v/projeto_rpg#readme) and [CLAUDE.md](https://github.com/Leoz-v/projeto_rpg/blob/main/CLAUDE.md).

## Upstream project and attribution

This adaptation is based on [Tidy 5e Sheets by kgar](https://github.com/kgar/foundry-vtt-tidy-5e-sheets).

Tidy 5e Sheets was itself built on the D&D 5e sheet ecosystem and the earlier Tidy5e Sheet work by [sdenec](https://github.com/sdenec) and [p4535992](https://github.com/p4535992).

This repository is an independent adaptation for projeto_rpg. It is not an official Tidy 5e Sheets release, is not affiliated with the Foundry VTT team, and is not endorsed by Wizards of the Coast.

## License

The code in this repository is covered by the [MIT License](LICENSE.txt). Preserve the copyright and license notices when redistributing covered source.

The target application's code and its SRD content have their own licensing and attribution requirements. This repository does not change or replace them.

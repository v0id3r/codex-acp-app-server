# Codex ACP for Jaz

The base is upstream `main` at [2525afa](https://github.com/agentclientprotocol/codex-acp/commit/2525afa):
[v2.18.0](https://github.com/agentclientprotocol/codex-acp/releases/tag/v2.18.0) and the eight fixes after it.
Keep these changes only while the matching upstream behavior is missing.

| Contract | Regression tests |
|---|---|
| An uncatalogued model without a reported reasoning effort keeps that choice unset through resume and `turn/start`. Catalogued models use the provider's default. | `model-reasoning-efforts.test.ts` |
| An advertised skill or slash command waits for its own v2 turn. Paths and shell variables can steer. | `prompt-v2-steering.test.ts` |
| Clients advertising `session.promptSuggestions` receive a single standard suggestion update, including on AIR. | `prompt-suggestions.test.ts` |
| A live async question uses a form where supported, falling back to text on failure. History keeps the question text. | `async-questions.test.ts`, `v2-resume-replay.test.ts` |

The Jaz release workflow runs the upstream `bundle:<platform>` script on each target and packages
the result with the matching pinned Codex runtime. The release tag must equal `v` plus the package version.
Run `node scripts/package-release.mjs` after the native bundle build to produce a local archive in `dist/release`.

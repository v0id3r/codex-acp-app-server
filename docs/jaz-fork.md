# Jaz fork

This fork is upstream [codex-acp](https://github.com/agentclientprotocol/codex-acp) v2.13.0 plus the
patches below and standalone packaging. Each patch is meant to go upstream; drop it once upstream
covers its contract.

| Patch                   | Where                                                              | What it changes                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v2 steering             | `src/CodexAcpServer.ts`                                            | Slash commands and skills stay out of a running v2 turn's steer and keep their own prompt slot.                                                                     |
| Model id without effort | `src/ModelId.ts`, `src/ModelConfigOption.ts`, `src/CodexAcpServer.ts` | A model id with no reasoning-effort suffix is accepted as the base model; with no effort the option reports an empty currentValue and the session carries no effort selection. |
| Standard prompt suggestions | `src/CodexAcpServer.ts`, `src/PromptSuggestionGenerator.ts`, `src/tool-calls/ClientCapabilities.ts`, `src/AcpV2ClientCapabilities.ts` | A client that advertises `session.promptSuggestions` gets the predicted follow-up prompt as ACP's `prompt_suggestions_update`, on v1 and v2; AIR keeps the `_meta` form. |
| Standalone releases     | `scripts/package-release.mjs`, `.github/workflows/jaz-release.yml` | Per-platform archives with the matching Codex runtime when a `v*-jaz.*` tag is pushed; `@openai/codex` is pinned exactly so a release is reproducible.                |

## Upstream tests

Upstream tests run unmodified, except where a patch changes the behaviour under test:
`src/__tests__/CodexACPAgent/prompt-v2-steering.test.ts` adds the cases where a slash command or a
`$skill` must not join a running turn's steer, `src/__tests__/CodexACPAgent/prompt-suggestions.test.ts`
adds the client that advertised `session.promptSuggestions`, and the e2e/integration fixtures pin their fixture
model ids to a non-null effort (the patch makes effort nullable).

## v2.13.0 notes

Upstream v2.13.0 adds read-only session history replay through `_session/read` with replay
cursors, shows messages between Codex subagents and their parents, and sends MCP permission prompt
metadata on ACP v2. Session cursors and `_session/read` are AIR-gated or ignored by a client that
does not use them. The fork pins Codex CLI 0.172.0, the version upstream v2.13.0 ships with.

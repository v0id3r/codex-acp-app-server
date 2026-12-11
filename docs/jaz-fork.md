# Jaz fork

This fork is upstream [codex-acp](https://github.com/agentclientprotocol/codex-acp) v2.14.0 plus the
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

## v2.14.0 notes

The fork includes upstream `17caeb5` and pins Codex CLI 0.177.1. ACP SDK 2.14 adds connection-wide
account quota, and upstream reports background work during active turns, restores foreground state
on resume, reports edited paths, supports Ultrafast, and respects saved trust and managed approvals.
The AIR provider model listing describes known models; it is not an account entitlement check.
The three behavioral fork patches remain necessary and keep their regression coverage.

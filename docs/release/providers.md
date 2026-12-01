# Providers and usage

Yume runs the installed CLI for the session. The CLI handles sign-in and model access using your provider account. The app’s own license controls workspace capacity.

| Provider | In Yume |
| --- | --- |
| Claude Code | Claude models and effort controls, CLI commands and skills, agents, Claude instruction files, and usage guards when the account reports the relevant windows |
| Codex | Codex models, native Plan and Review, history compaction, `/skill:name` discovery, `AGENTS.md`, and an optional JSON Schema for structured output |
| Gemini CLI | Select Gemini models on an enabled and detected Gemini installation |
| Kiro CLI | Select from models available to your installed Kiro CLI and account |

Use **Settings → Providers** to enable providers, manage CLI paths, and choose available models. Changing providers on an existing conversation creates a fork. The original tab and history remain available. CLI versions and account entitlements determine which models your installation offers.

## Understand usage and cost

**Context** measures the current conversation against the model’s window. **Provider usage** shows account windows the CLI reports, such as a Claude or Codex weekly limit. Use **Analytics** to explore recorded token and cost estimates by project, model, and time. Cost figures describe model usage and can differ from provider invoices, especially on subscription plans.

On local Claude subscription sessions, **Stop at 5h limit** can defer new Claude turns and preserve your draft when a reported 5-hour window reaches 99%. **Stop at Fable weekly limit** can route Fable turns to Opus at 98% when the account exposes a Fable-specific weekly meter. Both settings live in **Settings → General**. A meter may be absent for some plans. Routing also considers the available Claude and Codex accounts when making its own choices.

## Use tools and project extensions

Choose tools in the model picker. Use **Settings → Plugins** to inspect installed plugins, and use the composer’s `/` menu to find the commands and skills exposed by your CLI. Manage provider-specific MCP servers and project rules in the CLI’s configuration. On a default local desktop session, enabled tools can act on your files and run commands with your user’s access.

Codex options are available under the active Codex selection. Select a JSON Schema file there when you want structured output, or clear the path to return to regular responses. For a native review, select **review changes** and choose the uncommitted changes, base branch, commit, or custom instructions you want reviewed.

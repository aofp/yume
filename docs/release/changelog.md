# Release notes

## 0.57.0 · November 30, 2026

- Build your own **lo**, **med**, and **high** model ladders. Edit model and thinking bands, save presets, rename routes, and pick the pool for helpers. The route row explains how a turn was dispatched.
- Codex 6.2 models are available on compatible CLIs. Codex threads receive project instructions when they start, and the same chat surfaces show Claude and Codex tool activity.
- The title bar, settings, command palette, and project browser have fewer repeated controls. Running commands and agent groups show live elapsed time.
- Claude loops can use the agent’s requested wait and slow down when repeated checks return the same result. Re-arming a wake-up replaces the older one for that tab.

## 0.55.0 · November 22, 2026

- Introduced automatic Claude and Codex routing, smaller Codex helpers, and per-turn model and cost details. Version 0.57.0 replaces the original quick and smart routes with editable presets.
- Pane columns can be resized. Running agents dock below the latest chat activity and settle back into the transcript when they finish. Terminal blocks put status and elapsed time below the output.
- Claude analytics reads the full transcript history incrementally. On Windows, background quiet mode cuts animation and polling when a fullscreen app is in front.

## 0.54.0 · November 11, 2026

- Crash and reload recovery reopen recorded tabs and pane layout and follow a surviving CLI from its transcript.
- Tabs share capacity for heavy RunBash commands, block duplicate builds in one folder, and can message each other. Agents can wait for a background command’s output or exit result.
- Compaction keeps the original conversation title with a part number. RunBash fixes cover Windows quoting, Unicode input, stuck commands, and background exit codes.

## 0.53 series · November 2026

- Codex gained native skill discovery, JSON Schema responses, accurate per-request context usage, and more readable terminal and diff rows.
- Accounts without a Claude 5-hour meter display **no limit**. Claude retry and model fallback notices appear inline.
- 0.53.1 restored normal Linux WebKit compositing on affected systems.

See [GitHub Releases](https://github.com/aofp/yume/releases) for older versions, release assets, and exact dates. The [previous changelog](https://github.com/aofp/yume/blob/f26b40e3f1b8f4a904ce424a3eaa84ea4bd97f9b/docs/release/changelog.md) is archived on GitHub.

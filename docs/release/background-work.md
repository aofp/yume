# Background work

## Run agents alongside the main chat

Claude sessions can use Yume’s bundled agent roles for planning, exploration, edits, review, and small lookups. An agent group shows the latest action while it runs. Expand it to read the tool history and the report. Codex sessions show the provider’s own delegated agents in the same transcript. With routing enabled, Claude can also call Codex helpers from the configured pool when the account has room.

Use the **Agents** view to inspect agent definitions. The context-bar agent and process controls show activity for the current tab. The process total in the title bar covers the app.

## Keep a long command running

An agent can launch a build, test run, or other shell command in the background using Yume’s RunBash tool. Find it in the tab’s **background processes** menu to inspect its progress or cancel it. An agent can wait for a specific output line or the exit result while other work continues. Results that arrive together can return in one follow-up turn.

Heavy RunBash jobs share slots across tabs. A duplicate heavy command in the same folder waits for its earlier run. Agents can list open tabs and send a message to another tab to ask for a result or coordinate changes. Use Git worktrees when different sessions should edit independently.

## Schedule a check or repeat a task

Type `/schedule 15m Recheck the integration tests` to queue a timed prompt. `/schedule next …` and `/schedule done …` use turn events. Open the schedule indicator to inspect or cancel a task.

Use `/loop 3 Review the latest test output and report changes` for a bounded repeat. You can also give a time interval, such as `/loop 15m …`. Use `/loop status`, `/loop pause`, or `/loop stop` to manage it. In Claude sessions, the agent can ask the loop to wait before the next check. Repeated unchanged replies slow down the loop automatically. Open the loop indicator to see the current iteration, next check, and reason for a wait.

Scheduled jobs and loops live in the running app. If an applicable Claude usage guard is active, Yume defers new work until the limit allows it.

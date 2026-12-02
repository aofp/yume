# Workspaces and chat

## Keep related work in view

Open a new tab with **Ctrl+T** (**Cmd+T** on macOS). A tab holds its own project, conversation, provider, and model selection. Drag a tab to a docking zone to put it beside or below another session. **F8** distributes tabs into panes and **F7** combines them. Drag a column divider to resize both rows in that column. Double-click the divider to reset its width.

On a wide display, Yume Pro supports three columns with two rows each. Press **F8** with six tabs open to spread them across all six panes. [See the six-pane layout](../../gallery/#view-workspace-six).

Search **new parallel session (worktree)** in the command palette to open a separate checkout of the current repository. Give the new tab its own task or use it for a review while keeping the original checkout open. Yume removes a clean session worktree when you close it. It keeps worktrees with uncommitted changes or unique commits and tells you where the work was kept.

## Follow a turn

The transcript streams answer text and available thinking. Consecutive reads and searches can fold into one row. Open it to see each call. Edit rows show line changes, terminal rows keep output and elapsed time together, and running agents show their latest activity at the bottom of the transcript. A turn footer reports duration, usage or cost details when available.

Use **Ctrl+F** (**Cmd+F** on macOS) to find text in the current chat. The [long conversation example](../../gallery/#view-long-conversation-search) shows a match in an earlier turn. Scroll up to read an earlier turn and use the new-message counter to return to the bottom. Drop an image into the composer to attach it or use `@` to refer to a project file. When an agent needs a choice, answer its question inline.

## Review files and Git changes

Open **Files** to browse the project tree and preview code, images, PDFs, audio, or video. Open **Git** for staged and unstaged files and the current branch. Inspect the diff, then stage, unstage, commit, push, or switch branches from the Git panel. Write actions pause while the session is streaming or running a shell command.

Open the instruction editor to work on `CLAUDE.md` in a Claude session or `AGENTS.md` in a Codex session. Open **Session changes** from the palette to inspect edits recorded for the current conversation. When a rollback is available, the dialog shows the scope and any known conflicts before you choose what to restore.

## Reopen earlier work

**Ctrl+J** (**Cmd+J** on macOS) opens the projects and sessions browser. Open a project’s conversation list, then use **Ctrl+F** (**Cmd+F** on macOS) to find a conversation by title or matching text. Recent conversations are also available on the welcome screen and through the resume picker.

After a crash or page reload, Yume can reopen the tabs, conversations, and pane layout it recorded. If the CLI survived, the tab follows its saved transcript and offers a stop action. New messages in that tab wait until the recovered run ends.

## Make room in a long conversation

The context meter shows how much of the current model’s window is in use. For Claude sessions, **Ctrl+M** (**Cmd+M** on macOS) requests a compaction. A Claude agent can also use **SelfCompact** at a milestone to resume in a new conversation with a summary. Continued tabs keep the original title with a part number, such as `fix login [2]`. Codex offers its own native history compaction action in **Model & tools**.

Use **Settings → Appearance** or search the palette for `theme`, `font size`, or `line height`. Keyboard shortcuts, Vim mode, display scaling, fonts, and seven interface languages are available in the app. [Preview all 18 built-in themes](../../gallery/#themes).

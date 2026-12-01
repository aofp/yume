# How Yume runs a turn

Yume is a Tauri desktop app. The React renderer shows sessions, drafts, transcripts, and controls. The native backend coordinates windows, local process lifecycles, Git operations, and persistence. Local Claude sessions stream events from Claude Code. Yume’s provider bridge translates Codex, Gemini, and Kiro CLI events into the same desktop transcript.

The installed CLIs handle their own account authentication. For Claude usage, Yume reads the CLI’s reported account windows and usage output. The context meter describes the local conversation. Provider rate limits and billing are determined by the provider.

Session logs and app state live on the computer running the app or CLI. Requests and tool context needed for an answer go to the selected provider. Yume checks for releases and validates paid license keys against its licensing service.

Tool controls are provider-specific. On a default local desktop session, Claude uses bypass-permissions mode and Codex uses full-access mode. Tool selection and Yume’s shell rules control the features they cover. The ordinary desktop setup runs with the current user’s filesystem permissions. A Git worktree gives a session a separate checkout within the same repository.

## Remote Claude sessions

Enable **SSH** in **Settings → General** and search for **connect to remote server** in the command palette. Add a host or import an entry from your SSH config, enter the project path, then test the connection. The remote host supplies its own Claude Code installation, project files, and credentials.

The [provider guide](providers.md) covers access and model selection. See [the license](https://github.com/aofp/yume/blob/main/LICENSE) for distribution and paid-tier terms.

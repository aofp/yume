# Getting started

## 1. Install Yume

Open [Downloads](../../#releases) and select your OS and CPU. Yume publishes macOS packages for Apple silicon and Intel, Windows installers for x64 and ARM64, and Linux DEB and RPM packages for both x64 and ARM64. The release page lists the assets and the download section provides their SHA-256 checksums.

| Platform | What to open |
| --- | --- |
| macOS | The matching `.pkg`. Follow the installer and open Yume from Applications. |
| Windows | The matching `-setup.exe`. Follow the installer and open Yume from Start. |
| Linux | The `.deb` or `.rpm` for your distribution. Open Yume from the application menu. |

## 2. Connect a CLI

Install at least one provider CLI and sign in with the account you want to use. Follow the provider’s own setup instructions.

- [Claude Code quickstart](https://code.claude.com/docs/en/quickstart)
- [Codex CLI setup](https://learn.chatgpt.com/docs/codex/cli)
- [Gemini CLI setup](https://geminicli.com/docs/get-started/)
- [Kiro CLI setup](https://kiro.dev/docs/cli/)

In Yume, open **Settings → Providers**. Enable your provider and check its detected path. Redetect after installing or updating a CLI. If you use several installations, choose the executable you want there. For Claude Code, Yume can open the browser sign-in flow from the app.

## 3. Open a project and send a turn

1. Select a folder from the welcome screen or open a project with **Ctrl+O** (**Cmd+O** on macOS).
2. Open **Model & tools** from the composer. Select a model to pin it, or choose **yume** and a route for automatic selection.
3. Send a small request about a file in the project. Use `@` to find the file by name. Use `/` to find actions and provider commands.
4. Open a tool row to inspect the result. Look below the response for elapsed time and usage or cost when reported.

Use **Ctrl+P** (**Cmd+P** on macOS) to find a command without remembering a shortcut. **F1** opens the shortcut reference.

The free demo includes two tabs, two panes, and one window. A Yume license increases workspace capacity. Your provider account supplies model access and handles its own usage or billing.

[See the workspace and model controls in the interface gallery](../../gallery/).

# Troubleshooting

## Yume can’t find my CLI

Open a terminal and check that the provider CLI launches with your normal account. In **Settings → Providers**, refresh detection or set the executable path manually. Restart Yume if you just installed a CLI and its installer updated your PATH. For a CLI version that cannot run a selected model, update the CLI or choose a compatible model.

## Claude says I need to sign in

Use the sign-in dialog in Yume or run `claude auth login` from your terminal, then try the message again. When Yume offers a choice between subscription and API credentials, select the account you intend to use. You can keep different authentication settings on a remote SSH host.

## My draft won’t send

Check the context bar for a provider limit or a recovered run. For a Claude 5-hour guard, the app keeps the draft until you can send it. For a recovered run, wait for the old CLI to finish or use **stop it** in the recovery banner. A chat with a pinned provider can be forked to another enabled provider if you want to continue elsewhere.

## A Claude usage meter is missing

The usage display follows what the CLI reports for your plan. Some Claude accounts have no 5-hour meter. A missing usage reading can also mean the first refresh is still pending. Try the CLI’s `/usage` view to check what the provider currently reports.

## The Linux window disappears as I hover

Update to Yume 0.53.1 or newer, quit Yume completely, and launch it normally. Current Linux builds let WebKit use compositing by default. If you set `WEBKIT_DISABLE_COMPOSITING_MODE` explicitly, check your launcher or shell environment.

## I can only open two tabs

The free demo includes two tabs, two panes, and one window. [Yume Pro](../../#pricing) increases those limits. Monthly and lifetime keys activate in the app. If a key stops validating, use the retry banner once you’re online.

## Where can I get help?

Check [the current releases](https://github.com/aofp/yume/releases), join [Discord](https://discord.gg/RhWVqCUnCc), or [open an issue](https://github.com/aofp/yume/issues). Include your OS and architecture, Yume and CLI versions, and the steps that reproduce the issue. Share only the lines needed to show the error and remove account details or project content first.

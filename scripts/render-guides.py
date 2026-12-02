from html import escape
from pathlib import Path
import re

from markdown_it import MarkdownIt


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
PAGES = {
    "index": "Guide home",
    "getting-started": "Getting started",
    "features": "Workspaces and chat",
    "router": "Model routing",
    "background-work": "Background work",
    "providers": "Providers and usage",
    "faq": "Troubleshooting",
    "changelog": "Release notes",
    "technical": "Technical notes",
}


def page_link(name):
    return "./" if name == "index" else f"{name}.html"

def nav_link(key, label, active):
    state = ' aria-current="page"' if key == active else ""
    return f'      <a href="{page_link(key)}"{state}>{label}</a>'


def document_links(tokens):
    for token in tokens:
        if token.children:
            document_links(token.children)
        attr = {"link_open": "href", "image": "src"}.get(token.type)
        target = token.attrGet(attr) if attr else None
        if target is None:
            continue
        if target.startswith("../../"):
            token.attrSet(attr, target[3:])
        elif re.fullmatch(r"[a-z-]+\.md", target) and target[:-3] in PAGES:
            token.attrSet(attr, page_link(target[:-3]))


def render(name, title, article):
    side_nav = "\n".join(nav_link(key, label, name) for key, label in PAGES.items())
    marker = ' data-guide-index' if name == "index" else ""
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <meta name="description" content="{escape(title)} in the Yume desktop guide.">
  <title>{escape(title)} · Yume</title>
  <link rel="icon" href="../assets/yume.png">
  <link rel="stylesheet" href="../site.css?v=windows-native-20261201">
  <script defer src="../site.js?v=windows-native-20261201"></script>
</head>
<body{marker}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="site-width header-inner">
      <a href="../" class="brand"><img src="../assets/yume.png" width="32" height="32" alt="">yume</a>
      <nav class="site-nav" aria-label="Main">
        <a href="../#features">Workflows</a>
        <a href="../gallery/">Gallery</a>
        <a href="./" aria-current="page">Docs</a>
      </nav>
      <a href="../#releases" class="header-download">Download <span aria-hidden="true">↓</span></a>
    </div>
  </header>
  <div class="site-width guide-layout">
    <nav class="guide-nav" aria-label="Guide">
{side_nav}
    </nav>
    <main id="main" class="guide-article">
{article.rstrip()}
    </main>
  </div>
  <footer class="site-footer site-width">
    <a href="../" class="brand"><img src="../assets/yume.png" width="26" height="26" alt="">yume</a>
    <nav aria-label="Resources">
      <a href="https://github.com/aofp/yume/releases">Releases</a>
      <a href="https://github.com/aofp/yume/issues">Issues</a>
      <a href="https://discord.gg/RhWVqCUnCc">Discord</a>
    </nav>
  </footer>
</body>
</html>
"""


def main():
    parser = MarkdownIt("commonmark", {"html": False}).enable("table")
    for name in PAGES:
        source = DOCS / "release" / f"{name}.md"
        markdown = source.read_text(encoding="utf-8")
        title = markdown.splitlines()[0].removeprefix("# ")
        env = {}
        tokens = parser.parse(markdown, env)
        document_links(tokens)
        html = parser.renderer.render(tokens, parser.options, env)
        (DOCS / f"{name}.html").write_text(render(name, title, html), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()

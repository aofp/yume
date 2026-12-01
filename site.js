'use strict';

function makeButton(link) {
  const button = document.createElement('button');
  button.type = 'button';
  button.append(...link.childNodes);
  link.replaceWith(button);
  return button;
}

function setUpWindowPreviews() {
  for (const figure of document.querySelectorAll('[data-theme-preview], [data-demo]')) {
    const image = figure.querySelector('img');
    const original = figure.querySelector('[data-original]');
    const themeLabel = figure.querySelector('[data-active-theme]');
    const demoLink = figure.querySelector('.demo-link');
    const themes = [];
    let still = image.src;
    let stillAlt = image.alt;
    let active = themeLabel?.textContent;
    let currentTheme = null;
    let playing = false;
    let toggle;

    function display() {
      image.src = playing ? demoLink.href : still;
      image.alt = playing ? toggle.getAttribute('aria-label') : stillAlt;
      if (original && original.href !== still) original.href = still;
      if (themeLabel) themeLabel.textContent = playing ? themes[0].name : active;
      if (toggle) {
        toggle.textContent = playing ? 'Stop demo' : toggle.getAttribute('aria-label');
        toggle.setAttribute('aria-pressed', String(playing));
      }
      for (const theme of themes) {
        const selected = playing ? theme === themes[0] : theme === currentTheme;
        theme.button.setAttribute('aria-pressed', String(selected));
      }
    }

    for (const link of figure.querySelectorAll('[data-theme]')) {
      const name = link.dataset.name;
      const theme = { button: makeButton(link), href: link.href, name };
      theme.button.style.setProperty('--swatch', link.style.getPropertyValue('--swatch'));
      theme.button.setAttribute('aria-pressed', String(name === active));
      if (name === active) currentTheme = theme;
      theme.button.addEventListener('click', () => {
        playing = false;
        currentTheme = theme;
        active = name;
        still = theme.href;
        stillAlt = `Full Yume window in ${name}, with Claude Code applying a fix and Codex reviewing in a separate worktree`;
        display();
      });
      themes.push(theme);
    }

    if (demoLink) {
      const label = demoLink.textContent.trim().replace(/\s*↗$/, '');
      toggle = makeButton(demoLink);
      toggle.className = 'demo-toggle';
      toggle.textContent = label;
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('aria-pressed', 'false');
      toggle.addEventListener('click', () => {
        playing = !playing;
        display();
      });
      image.addEventListener('error', () => {
        if (playing) {
          playing = false;
          display();
        }
      });
    }
  }
}

function markGallerySection() {
  const links = [...document.querySelectorAll('[data-gallery-jumps] a')];
  if (!links.length) return;
  const update = () => {
    const target = document.getElementById(location.hash.slice(1));
    const section = target?.closest('.gallery-section');
    for (const link of links) {
      if (section?.id === link.hash.slice(1)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  update();
  window.addEventListener('hashchange', update);
}

async function loadDownloads() {
  const downloadLinks = document.querySelectorAll('[data-download]');
  if (!downloadLinks.length) return;

  try {
    const response = await fetch('releases/releases.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const manifest = await response.json();
    if (typeof manifest.latest !== 'string' || !/^\d+\.\d+\.\d+$/.test(manifest.latest)) return;
    const release = manifest.releases?.find(entry => entry.version === manifest.latest);
    if (!release) return;
    const checksums = document.getElementById('checksums-list');
    for (const link of downloadLinks) {
      const key = link.dataset.download;
      const file = release.downloads?.[key];
      if (typeof file !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._+-]+\.(pkg|exe|deb|rpm)$/.test(file)) continue;
      link.href = `https://github.com/aofp/yume/releases/download/v${release.version}/${encodeURIComponent(file)}`;
      const digest = release.checksums?.[key];
      if (typeof digest !== 'string' || !/^[a-f0-9]{64}$/i.test(digest)) continue;
      const fileName = document.createElement('dt');
      const value = document.createElement('dd');
      const code = document.createElement('code');
      fileName.textContent = file;
      code.textContent = digest;
      value.append(code);
      checksums.append(fileName, value);
    }
    if (checksums.childElementCount) checksums.closest('details').hidden = false;
    for (const label of document.querySelectorAll('[data-release-version]')) label.textContent = release.version;
  } catch {
    // The links point to GitHub Releases until the manifest is available.
  }
}

function followLegacyGuideLink() {
  const legacyViewer = document.body.hasAttribute('data-legacy-guide');
  const guideIndex = document.body.hasAttribute('data-guide-index');
  if (!legacyViewer && !guideIndex) return;

  const legacy = {
    'API_REFERENCE.md': 'technical.html',
    'COMPLETE_ARCHITECTURE.md': 'technical.html',
    'TROUBLESHOOTING_GUIDE.md': 'faq.html',
    'release/index.md': './',
    'release/getting-started.md': 'getting-started.html',
    'release/features.md': 'features.html',
    'release/faq.md': 'faq.html',
    'release/changelog.md': 'changelog.html',
  };
  const hash = location.hash.slice(1);
  if (legacyViewer) {
    const topics = ['getting-started', 'features', 'faq', 'changelog'];
    location.replace(topics.includes(hash) ? `../${hash}.html` : '../');
  } else if (Object.hasOwn(legacy, hash)) {
    location.replace(legacy[hash]);
  }
}

followLegacyGuideLink();
setUpWindowPreviews();
markGallerySection();
loadDownloads();

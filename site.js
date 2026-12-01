'use strict';

function setUpLightbox() {
  if (!document.querySelector('[data-shot]') || !window.HTMLDialogElement?.prototype.showModal) return;
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-labelledby', 'lightbox-caption');
  box.innerHTML = `
    <div class="lightbox-head">
      <p id="lightbox-caption"></p>
      <div class="lightbox-actions">
        <a class="button button-small button-secondary" target="_blank" rel="noopener">Full size ↗</a>
        <form method="dialog"><button class="button button-small" autofocus>Close</button></form>
      </div>
    </div>
    <img alt="">
  `;
  document.body.append(box);

  const image = box.querySelector('img');
  const caption = box.querySelector('p');
  const fullSize = box.querySelector('a');
  let trigger;

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target instanceof Element && event.target.closest('a[data-shot]');
    if (!link) return;
    const description = link.querySelector('img')?.alt || '';
    caption.textContent = description;
    image.alt = description;
    image.src = link.href;
    fullSize.href = link.href;
    trigger = link;
    box.showModal();
    event.preventDefault();
  });
  box.addEventListener('click', event => {
    if (event.target === box) {
      const rect = box.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) box.close();
    }
  });
  box.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
}

function setUpDemos() {
  for (const figure of document.querySelectorAll('[data-demo]')) {
    const media = figure.querySelector('img');
    const link = figure.querySelector('.demo-link');
    const still = media.getAttribute('src');
    const playLabel = link.textContent.trim().replace(/\s*↗$/, '');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'demo-toggle';
    const setPlaying = playing => {
      button.setAttribute('aria-pressed', String(playing));
      button.textContent = playing ? 'Stop demo' : playLabel;
      media.src = playing ? link.href : still;
    };
    button.setAttribute('aria-pressed', 'false');
    button.textContent = playLabel;
    button.addEventListener('click', () => setPlaying(button.getAttribute('aria-pressed') === 'false'));
    media.addEventListener('error', () => {
      if (button.getAttribute('aria-pressed') === 'true') setPlaying(false);
      button.replaceWith(link);
    });
    link.replaceWith(button);
  }
}

function setUpGallery() {
  const filters = document.querySelector('[data-gallery-filters]');
  if (!filters) return;

  const groups = [...document.querySelectorAll('[data-gallery-group]')];
  const count = document.querySelector('[data-gallery-count]');
  const ids = new Set(groups.map(group => group.id));
  const buttons = new Map();
  const update = () => {
    const hash = location.hash.slice(1);
    const selected = ids.has(hash) ? hash : 'all';
    let visible = 0;
    for (const group of groups) {
      group.hidden = selected !== 'all' && group.id !== selected;
      if (!group.hidden) visible += group.querySelectorAll('.gallery-card').length;
    }
    for (const [id, button] of buttons) button.setAttribute('aria-pressed', String(id === selected));
    count.textContent = `${visible} ${visible === 1 ? 'view' : 'views'}`;
  };

  for (const link of filters.querySelectorAll('a')) {
    const id = link.hash.slice(1);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = link.textContent;
    button.addEventListener('click', () => {
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      update();
    });
    buttons.set(id, button);
    link.replaceWith(button);
  }
  window.addEventListener('hashchange', update);
  window.addEventListener('popstate', update);
  update();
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
setUpLightbox();
setUpDemos();
setUpGallery();
loadDownloads();

// app.js — the real frontend, talking to the actual API routes built in
// src/routes/. Structure mirrors the interactive mockups we designed.

// --- Icons ---
// Clean inline SVG icons (no external font/CDN dependency), matching the
// line-icon style used in the original interactive mockups. Each uses
// stroke="currentColor" so it automatically picks up the button/element's
// text color - including hover, active, and disabled states already
// defined in styles.css, with no extra CSS needed per icon.
const ICONS = {
  back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  'chevron-left': '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  'chevron-right': '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  download: '<svg viewBox="2 1 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"/></svg>',
  star: '<svg viewBox="0.2 0 23.6 22.3" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 16.9 5.8 20.3l1.6-6.8L2.2 8.9l6.9-.6L12 2z"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  settings: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
  trash: '<svg viewBox="1 0 22 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m4 0l-1 14a2 2 0 01-2 2H7a2 2 0 01-2-2L4 6h16z"/></svg>',
  ban: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="18.4" y1="18.4" x2="5.6" y2="5.6"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="44" height="44" fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>',
  'video-badge': '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M10 8.2v7.6l6-3.8z" fill="var(--bg)"/></svg>',
  grid: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  'grid-large': '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/></svg>',
  restore: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
  volume: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>',
  'volume-mute': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M17 9l6 6M23 9l-6 6"/></svg>',
  fullscreen: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>',
};

// Finds every <i class="icon-xxx"> inside the given root (or the whole
// page by default) and swaps in the real SVG. Called once on load, and
// again after anything that inserts new icon markup dynamically (the
// album list, the video grid, etc.), so icons are always real rather
// than left as bare text placeholders.
function renderIcons(root) {
  (root || document).querySelectorAll('i[class*="icon-"]').forEach(el => {
    const name = [...el.classList].find(c => c.startsWith('icon-') && c !== 'icon-btn' && c !== 'icon-green' && ICONS[c.slice(5)]);
    if (name) el.innerHTML = ICONS[name.slice(5)];
  });
}
renderIcons(); // covers every icon already sitting in the static HTML

// The login screen shows the logo if one's set, falling back to the text
// heading otherwise. This runs immediately, before any login happens.
fetch('/public-logo').then(r => r.json()).then(({ logoDataUrl }) => {
  if (logoDataUrl) {
    document.getElementById('loginLogo').src = logoDataUrl;
    document.getElementById('loginLogo').style.display = 'block';
    document.getElementById('loginHeading').style.display = 'none';

    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
    fav.href = logoDataUrl;
  }
}).catch(() => {}); // no logo set yet, or offline - the text heading stays as the fallback

const state = {
  authHeader: localStorage.getItem('authHeader') || null,
  isAdmin: localStorage.getItem('isAdmin') === 'true',
  clients: [],
  currentClientId: null,
  albums: [],
  currentAlbumId: null,
  videos: [],
  gridSize: 'small',
  previewMode: 'grid', // 'grid' | 'deleted'
  previewIdx: 0,
  deletedVideos: [],
  deletedClientName: '',
  deletedGroups: {}, // albumId -> { name, albumDeleted, videos } - all albums with deleted items
  deletedAlbumId: null, // which group Deleted Files is currently browsing into, null = the album list
  formTarget: null, // { clientId, albumId } or { clientId, albumId: null } for new
  formStartVal: '', formStartDate: null, formStartIsNow: false,
  formEndVal: '', formEndDate: null,
  calMonth: new Date().getMonth(), calYear: new Date().getFullYear(),
  pickerField: null,
  modalOpen: false,
};

// --- Apply all static text from content.js, so wording only needs editing there ---
function applyContent() {
  document.title = CONTENT.pageTitle;
  document.querySelector('#screenLogin h1').textContent = CONTENT.login.heading;
  document.getElementById('loginUsername').placeholder = CONTENT.login.usernamePlaceholder;
  document.getElementById('loginPassword').placeholder = CONTENT.login.passwordPlaceholder;
  document.getElementById('loginBtn').textContent = CONTENT.login.loginButton;

  if (CONTENT.settings) {
    document.getElementById('settingsHeading').textContent = CONTENT.settings.heading;
    document.getElementById('settingsLogoLabel').textContent = CONTENT.settings.logoLabel;
    document.getElementById('settingsCssLabel').textContent = CONTENT.settings.customCssLabel;
    document.getElementById('settingsTextLabel').textContent = CONTENT.settings.textLabel;
    document.getElementById('saveSettingsBtn').textContent = CONTENT.settings.saveButton;
    document.getElementById('customCssInput').placeholder = CONTENT.settings.customCssPlaceholder;
  }
  if (CONTENT.footer) {
    document.getElementById('settingsLink').textContent = CONTENT.footer.settingsLink;
    document.getElementById('logoutLink').textContent = CONTENT.footer.logoutLink;
  }
  if (CONTENT.clients.deleteButton) {
    document.getElementById('deleteClientBtn').textContent = CONTENT.clients.deleteButton;
  }

  document.getElementById('deletedFilesBtn').innerHTML = `<i class="icon-trash"></i><span>${CONTENT.topbar.deletedButton}</span>`;
  document.getElementById('newAlbumBtn').innerHTML = `<i class="icon-plus icon-green"></i><span>${CONTENT.topbar.newAlbumButton}</span>`;

  document.getElementById('formName').placeholder = CONTENT.albumForm.namePlaceholder;
  document.getElementById('formStartLockedNote').textContent = CONTENT.albumForm.startLockedNote;
  document.getElementById('formEndLockedNote').textContent = CONTENT.albumForm.endLockedNote;
  document.getElementById('pickerNowLink').textContent = CONTENT.albumForm.startCapturingNowLink;
  document.getElementById('endCaptureNowLink').textContent = CONTENT.albumForm.endCaptureNowLink;

  document.getElementById('timeSelect').previousElementSibling.textContent = CONTENT.picker.timeLabel;
  document.getElementById('pickerCancel').textContent = CONTENT.picker.cancelButton;
  document.getElementById('pickerDone').textContent = CONTENT.picker.doneButton;

  const sortSel = document.getElementById('sortSelect');
  sortSel.innerHTML = `
    <option value="newest">${CONTENT.videos.sortNewest}</option>
    <option value="oldest">${CONTENT.videos.sortOldest}</option>
    <option value="az">${CONTENT.videos.sortAlphabetical}</option>`;

  document.querySelector('#downloadAllBtn span').textContent = CONTENT.videos.downloadAllButton;
  document.getElementById('resetMarksLink').textContent = CONTENT.albumForm.resetMarksLink;

  document.getElementById('previewHintRow').textContent = CONTENT.preview.hintRow;
  document.getElementById('previewRestoreBtn').textContent = CONTENT.deletedFiles.restoreButton;
  document.querySelector('#deletedView .meta-text').textContent = CONTENT.deletedFiles.retentionNote;

  document.getElementById('addClientHeading').textContent = state.clients.length ? CONTENT.clients.addHeading : CONTENT.clients.addFirstClientHeading;
  document.getElementById('newClientName').placeholder = CONTENT.clients.namePlaceholder;
  document.getElementById('addClientBtn').textContent = CONTENT.clients.addButton;
  document.getElementById('addConnectBtn').textContent = CONTENT.clients.connectButton;
  document.getElementById('addCopyConnectLinkBtn').textContent = CONTENT.clients.copyLinkButton;
  document.querySelector('#editClientView .screen-title').textContent = CONTENT.clients.editHeading;
  document.getElementById('saveClientEditBtn').textContent = CONTENT.clients.saveButton;
  document.getElementById('newClientNameLabel').textContent = CONTENT.clients.nameLabel;
  document.querySelectorAll('#editClientView label')[0].textContent = CONTENT.clients.nameLabel;
  // These two used to be found by position (label[1], label[2]) - broke the
  // moment the connect-flow section above added new labels in between, so
  // they're looked up by id instead now, same as everything else here.
  document.getElementById('editClientIgIdLabel').textContent = CONTENT.clients.igIdLabel;
  document.getElementById('editClientTokenLabel').textContent = CONTENT.clients.tokenLabel;

  document.getElementById('connectLabel').textContent = CONTENT.clients.connectLabel;
  document.getElementById('generateConnectLinkBtn').textContent = CONTENT.clients.connectButton;
  document.getElementById('copyConnectLinkBtn').textContent = CONTENT.clients.copyLinkButton;
  document.getElementById('manualLabel').textContent = CONTENT.clients.manualLabel;
  renderIcons();
}
applyContent();

// Fills {placeholders} in a wording string, e.g. fill(CONTENT.x, {count: 3}).
// Wording is stored as plain text (not code) so it stays safely editable
// from the admin Settings screen.
function fill(template, values) {
  return String(template || '').replace(/\{(\w+)\}/g, (_, key) =>
    values[key] !== undefined ? values[key] : `{${key}}`);
}

// --- API helper ---
async function api(path, opts = {}) {
  const res = await fetch(`/api${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': state.authHeader,
      ...(opts.headers || {}),
    },
  });
  if (res.status === 401) { showLogin(); throw new Error('Not authenticated'); }
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

// "23 Sep test" -> "23-sep-test" - for naming a downloaded file after a
// capture, so it can't come out with spaces/punctuation a filesystem
// might choke on.
function slugifyFilename(name) {
  return (name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'capture';
}

// Triggers a real browser "save as" for a URL, rather than navigating to
// it - window.open() on a plain URL just opens/plays the file in a new
// tab instead of downloading it, since B2 doesn't send a download-style
// header unless the signed URL explicitly asks for one (see the
// ?download=1 links this is used with).
function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  if (filename) a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// Same idea, but for a route on our own server that needs our login
// header - window.open() (or a plain link) can't attach that header, so
// the browser gets rejected with "Not authenticated". Fetches it
// ourselves instead and downloads the result as a local file.
async function downloadFile(path, filename) {
  const res = await fetch(`/api${path}`, { headers: { Authorization: state.authHeader } });
  if (res.status === 401) { showLogin(); throw new Error('Not authenticated'); }
  if (!res.ok) throw new Error(`Download failed: ${res.status}`);
  const blobUrl = URL.createObjectURL(await res.blob());
  triggerDownload(blobUrl, filename);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
}

document.getElementById('logoutLink').addEventListener('click', () => {
  localStorage.removeItem('authHeader');
  localStorage.removeItem('isAdmin');
  state.authHeader = null;
  state.isAdmin = false;
  document.getElementById('loginUsername').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginError').textContent = '';
  showLogin();
});

// --- Login ---
function showLogin() {
  document.getElementById('screenLogin').style.display = 'flex';
  document.getElementById('screenApp').style.display = 'none';
}
document.getElementById('loginBtn').addEventListener('click', doLogin);
document.getElementById('loginPassword').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
document.getElementById('loginUsername').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
async function doLogin() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  state.authHeader = 'Basic ' + btoa(`${username}:${password}`);
  try {
    await api('/clients');
    // Determine admin status by attempting an admin-only no-op change.
    // A 403 means valid login but team-level access.
    try {
      await api('/settings', { method: 'PATCH', body: JSON.stringify({}) });
      state.isAdmin = true;
    } catch {
      state.isAdmin = false;
    }
    localStorage.setItem('authHeader', state.authHeader);
    localStorage.setItem('isAdmin', String(state.isAdmin));
    startApp();
  } catch {
    document.getElementById('loginError').textContent = CONTENT.login.errorIncorrect;
  }
}

async function startApp() {
  document.getElementById('screenLogin').style.display = 'none';
  document.getElementById('screenApp').style.display = 'block';

  await loadSettings();

  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = state.isAdmin ? '' : 'none';
  });

  state.clients = (await api('/clients')).sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  const sel = document.getElementById('clientSelect');
  sel.innerHTML = state.clients.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  sel.onchange = () => showAlbums(sel.value);

  if (state.clients.length) {
    // Reopen on whichever artist was being viewed before a refresh, if they
    // still exist; otherwise the first in the list.
    let savedId = null;
    try { savedId = localStorage.getItem('lastClientId'); } catch {}
    showAlbums(state.clients.some(c => c.id === savedId) ? savedId : state.clients[0].id);
  } else if (state.isAdmin) {
    // Only an admin can actually add clients, so show the add-client screen.
    // Nothing to go back to yet, so no back button.
    showAddClient(false);
  } else {
    showScreen('albumsView');
    document.getElementById('albumList').innerHTML = '<div class="meta-text">No artists set up yet.</div>';
  }

  // Not client-specific and rarely changes fast enough to matter, so this
  // is fetched once per session rather than on every client/album switch.
  loadStorageUsage();
}

// Backblaze's B2 storage is free for the first 10GB, then billed per GB -
// this is that free allowance, not an actual cap on what the app can store.
const STORAGE_FREE_LIMIT_GB = 10;

async function loadStorageUsage() {
  try {
    const { gb } = await api('/storage-usage');
    const usedGb = parseFloat(gb);
    const pct = Math.min(100, (usedGb / STORAGE_FREE_LIMIT_GB) * 100);
    const isDanger = pct >= 90;

    const indicator = document.getElementById('storageUsageIndicator');
    indicator.style.display = 'block';
    indicator.style.width = `${document.getElementById('deletedFilesBtn').offsetWidth}px`;
    document.getElementById('storageUsageBarFill').style.width = `${pct}%`;
    document.getElementById('storageUsageBarFill').classList.toggle('danger', isDanger);
    document.getElementById('storageUsageText').textContent = `${gb} GB / ${STORAGE_FREE_LIMIT_GB} GB`;
    document.getElementById('storageUsageWarning').style.display = isDanger ? 'block' : 'none';
  } catch {
    // Left hidden on failure - not worth a toast over a label nobody's waiting on.
  }
}
document.getElementById('storageUsageWarningLink').addEventListener('click', () => {
  showAlert("Backblaze stores the first 10GB free, then charges a small amount per GB each month (roughly $7 per TB). But if your Backblaze account has a storage cap set, anything over the cap is refused: new captures would fail to save and be lost. Check Caps & Alerts in your Backblaze account.");
});

// --- Settings (wording, custom CSS, logo) ---
async function loadSettings() {
  try {
    const settings = await api('/settings');
    state.settings = settings;
    if (settings.content) deepMerge(CONTENT, settings.content);
    applyContent();
    applyCustomCss(settings.customCss);
    applyLogo(settings.logoDataUrl);
  } catch {
    // Fall back to the built-in defaults in content.js.
    applyContent();
  }
}

// Merges saved wording over the defaults, so any field added in a later
// version still has a sensible value even if the saved copy predates it.
function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

function applyCustomCss(css) {
  let el = document.getElementById('customCssTag');
  if (!el) {
    el = document.createElement('style');
    el.id = 'customCssTag';
    document.head.appendChild(el);
  }
  el.textContent = css || '';
}

function applyLogo(dataUrl) {
  const header = document.getElementById('appLogo');
  const preview = document.getElementById('settingsLogoPreview');
  if (dataUrl) {
    header.src = dataUrl; header.style.display = 'block';
    preview.src = dataUrl; preview.style.display = 'block';
    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
    fav.href = dataUrl;
  } else {
    header.style.display = 'none';
    preview.style.display = 'none';
  }
}

// Turns a key like "namePlaceholder" into "Name placeholder" so the
// settings screen reads in plain English rather than code.
function humaniseKey(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, c => c.toUpperCase())
    .toLowerCase()
    .replace(/client/g, 'artist') // this app calls them artists everywhere
    .replace(/^./, c => c.toUpperCase());
}

// Builds one labelled text box per piece of wording, grouped by section.
// Generated from the content itself, so any wording added in future
// automatically appears here without extra work.
function renderContentFields(content) {
  const wrap = document.getElementById('contentFields');
  wrap.innerHTML = '';

  for (const [section, value] of Object.entries(content)) {
    if (typeof value === 'string') {
      wrap.appendChild(buildField([section], section, value));
      continue;
    }
    const group = document.createElement('div');
    group.className = 'content-group';
    const title = document.createElement('div');
    title.className = 'content-group-title';
    title.textContent = humaniseKey(section);
    group.appendChild(title);
    for (const [key, text] of Object.entries(value)) {
      if (typeof text !== 'string') continue;
      group.appendChild(buildField([section, key], key, text));
    }
    wrap.appendChild(group);
  }
}

function buildField(pathParts, key, value) {
  const row = document.createElement('div');
  row.className = 'content-field';
  const label = document.createElement('label');
  label.textContent = humaniseKey(key);
  const input = document.createElement(value.length > 60 ? 'textarea' : 'input');
  if (input.tagName === 'TEXTAREA') input.rows = 2;
  else input.type = 'text';
  input.value = value;
  input.dataset.path = pathParts.join('.');
  row.appendChild(label);
  row.appendChild(input);
  return row;
}

// Reads every generated box back into the same nested shape the app uses.
function collectContentFields() {
  const result = {};
  document.querySelectorAll('#contentFields [data-path]').forEach(input => {
    const parts = input.dataset.path.split('.');
    if (parts.length === 1) {
      result[parts[0]] = input.value;
    } else {
      if (!result[parts[0]]) result[parts[0]] = {};
      result[parts[0]][parts[1]] = input.value;
    }
  });
  return result;
}

document.getElementById('settingsLink').addEventListener('click', () => {
  showScreen('settingsView');
  document.getElementById('customCssInput').value = state.settings?.customCss || '';
  renderContentFields(state.settings?.content || CONTENT);
});
document.getElementById('backFromSettingsBtn').addEventListener('click', () => showScreen('albumsView'));

document.getElementById('logoFileInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.pendingLogoDataUrl = reader.result;
    document.getElementById('settingsLogoPreview').src = reader.result;
    document.getElementById('settingsLogoPreview').style.display = 'block';
  };
  reader.readAsDataURL(file);
});

document.getElementById('saveSettingsBtn').addEventListener('click', async () => {
  try {
    const body = {
      content: collectContentFields(),
      customCss: document.getElementById('customCssInput').value,
    };
    if (state.pendingLogoDataUrl) body.logoDataUrl = state.pendingLogoDataUrl;
    const saved = await api('/settings', { method: 'PATCH', body: JSON.stringify(body) });
    state.settings = saved;
    state.pendingLogoDataUrl = null;
    deepMerge(CONTENT, saved.content);
    applyContent();
    applyCustomCss(saved.customCss);
    applyLogo(saved.logoDataUrl);

    showAlbums(state.currentClientId);
    showToast(CONTENT.settings?.savedToast || 'Settings saved.', null);
  } catch {
    showAlert('Something went wrong saving these settings. Please try again.');
  }
});

document.getElementById('deleteClientBtn').addEventListener('click', () => {
  showConfirm(CONTENT.clients.deleteConfirm, async () => {
    try {
      await api(`/clients/${state.currentClientId}`, { method: 'DELETE' });
      startApp();
    } catch {
      showAlert(CONTENT.clients.saveFailedWarning);
    }
  });
});

// The client this screen has created so far. Connecting needs a saved client
// to attach the link to, so the first click of "Connect via Instagram" (or of
// "Add client") saves it; anything after that reuses it, renaming if the name
// was changed, so nothing is ever created twice.
let newClient = null;

function showAddClient(canGoBack) {
  newClient = null;
  document.getElementById('newClientName').value = '';
  document.getElementById('addConnectLinkBox').style.display = 'none';
  document.getElementById('addClientBtn').textContent = CONTENT.clients.addButton;
  document.getElementById('backFromAddClientBtn').style.display = canGoBack ? '' : 'none';
  document.getElementById('addClientHeading').textContent = canGoBack ? CONTENT.clients.addHeading : CONTENT.clients.addFirstClientHeading;
  showScreen('noClientsView');
}

async function ensureNewClient(name) {
  if (!newClient) {
    const created = await api('/clients', { method: 'POST', body: JSON.stringify({ name }) });
    newClient = { id: created.id, name };
  } else if (newClient.name !== name) {
    await api(`/clients/${newClient.id}`, { method: 'PATCH', body: JSON.stringify({ name }) });
    newClient.name = name;
  }
  return newClient.id;
}

// Leaves the add screen for the new client's own page (reloading the client
// list first so it shows up in the dropdown).
async function finishAddClient(id) {
  newClient = null;
  await startApp();
  await showAlbums(id);
}

document.getElementById('addClientIconBtn').addEventListener('click', () => showAddClient(true));
document.getElementById('backFromAddClientBtn').addEventListener('click', async () => {
  if (newClient) await finishAddClient(newClient.id); // already saved by "Connect" - keep it, don't lose it
  else showScreen('albumsView');
});

document.getElementById('addConnectBtn').addEventListener('click', async () => {
  const name = document.getElementById('newClientName').value.trim();
  if (!name) { showAlert(CONTENT.clients.connectNeedsNameWarning); return; }
  let id;
  try {
    id = await ensureNewClient(name);
  } catch (err) {
    showAlert(CONTENT.clients.addFailedWarning);
    return;
  }
  try {
    const { url, expiresAt } = await api(`/clients/${id}/connect-link`, { method: 'POST' });
    document.getElementById('addConnectLinkInput').value = url;
    document.getElementById('addConnectLinkNote').textContent = fill(CONTENT.clients.linkExpiryNote, { time: fmtShort(expiresAt) });
    document.getElementById('addConnectLinkBox').style.display = '';
    document.getElementById('addClientBtn').textContent = CONTENT.clients.doneButton;
  } catch (err) {
    showAlert(CONTENT.clients.connectLinkFailedWarning);
  }
});
document.getElementById('addCopyConnectLinkBtn').addEventListener('click', () => copyLinkFrom('addConnectLinkInput'));

document.getElementById('addClientBtn').addEventListener('click', async () => {
  const name = document.getElementById('newClientName').value.trim();
  if (!name) { showAlert(CONTENT.clients.missingNameWarning); return; }
  try {
    await finishAddClient(await ensureNewClient(name));
  } catch (err) {
    showAlert(CONTENT.clients.addFailedWarning);
  }
});

if (state.authHeader) startApp().catch(showLogin); else showLogin();

document.getElementById('editClientBtn').addEventListener('click', () => {
  const client = state.clients.find(c => c.id === state.currentClientId);
  if (!client) return;
  document.getElementById('editClientName').value = client.name || '';
  document.getElementById('editClientIgId').value = client.igUserId || '';
  // The server never sends the saved token (see publicClient in
  // routes/clients.js), so this starts empty - the placeholder just says
  // whether one is already saved.
  const tokenInput = document.getElementById('editClientToken');
  tokenInput.value = '';
  tokenInput.placeholder = client.hasToken ? CONTENT.clients.tokenSavedPlaceholder : CONTENT.clients.tokenPlaceholder;
  renderConnectStatus(client);
  document.getElementById('manualFields').style.display = 'none'; // manual entry stays tucked away until asked for
  showScreen('editClientView');
});
document.getElementById('backFromEditClientBtn').addEventListener('click', () => showScreen('albumsView'));

document.getElementById('manualLabel').addEventListener('click', () => {
  const fields = document.getElementById('manualFields');
  fields.style.display = fields.style.display === 'none' ? '' : 'none';
});

function renderConnectStatus(client) {
  document.getElementById('connectLinkBox').style.display = 'none'; // fresh open - don't show a stale link from last time
  const statusEl = document.getElementById('connectStatus');
  if (client.tokenNeedsReconnect) {
    statusEl.textContent = CONTENT.clients.connectStatusNeedsReconnect;
  } else if (client.hasToken) {
    statusEl.textContent = client.igUsername
      ? fill(CONTENT.clients.connectStatusConnected, { username: client.igUsername })
      : CONTENT.clients.connectStatusConnectedNoUsername;
  } else if (client.connectTokenExpiresAt && new Date(client.connectTokenExpiresAt) > new Date()) {
    statusEl.textContent = fill(CONTENT.clients.connectStatusPendingLink, { time: fmtShort(client.connectTokenExpiresAt) });
  } else {
    statusEl.textContent = CONTENT.clients.connectStatusNone;
  }
}
document.getElementById('generateConnectLinkBtn').addEventListener('click', async () => {
  try {
    const { url, expiresAt } = await api(`/clients/${state.currentClientId}/connect-link`, { method: 'POST' });
    document.getElementById('connectLinkInput').value = url;
    document.getElementById('connectLinkNote').textContent = fill(CONTENT.clients.linkExpiryNote, { time: fmtShort(expiresAt) });
    document.getElementById('connectLinkBox').style.display = ''; // falls back to the CSS default (block)
    document.getElementById('connectStatus').textContent = fill(CONTENT.clients.connectStatusPendingLink, { time: fmtShort(expiresAt) });
  } catch (err) {
    showAlert(CONTENT.clients.connectLinkFailedWarning);
  }
});
async function copyLinkFrom(inputId) {
  const input = document.getElementById(inputId);
  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    document.execCommand('copy'); // fallback if the Clipboard API is unavailable (e.g. not on HTTPS)
  }
  showToast(CONTENT.clients.linkCopiedToast, null);
}
document.getElementById('copyConnectLinkBtn').addEventListener('click', () => copyLinkFrom('connectLinkInput'));
document.getElementById('saveClientEditBtn').addEventListener('click', async () => {
  const name = document.getElementById('editClientName').value.trim();
  if (!name) { showAlert(CONTENT.clients.missingNameWarning); return; }
  try {
    const body = {
      name,
      igUserId: document.getElementById('editClientIgId').value.trim(),
    };
    const newToken = document.getElementById('editClientToken').value.trim();
    if (newToken) body.accessToken = newToken; // blank = keep the saved one
    await api(`/clients/${state.currentClientId}`, { method: 'PATCH', body: JSON.stringify(body) });
    await startApp();
    showToast(CONTENT.clients.savedToast, null);
  } catch (err) {
    showAlert(CONTENT.clients.saveFailedWarning);
  }
});

// --- Screens ---
// Every top-level screen in the app is listed here. Whichever navigation
// action runs, this is the ONLY thing that should decide what's visible -
// that guarantees exactly one screen shows at a time, with nothing left
// stacked underneath from an earlier click.
const ALL_SCREENS = ['albumsView', 'albumFormView', 'videosView', 'deletedView', 'editClientView', 'settingsView', 'noClientsView'];
function showScreen(id) {
  ALL_SCREENS.forEach(s => {
    const el = document.getElementById(s);
    if (el) el.style.display = (s === id) ? 'block' : 'none';
  });
  document.querySelector('.topbar').style.display = (id === 'albumsView') ? 'flex' : 'none';
}

// --- Albums list ---
async function showAlbums(clientId) {
  state.currentClientId = clientId;
  try { localStorage.setItem('lastClientId', clientId); } catch {}
  document.getElementById('clientSelect').value = clientId;
  showScreen('albumsView');
  state.albums = await api(`/clients/${clientId}/albums`);
  renderAlbumList();
}

function renderAlbumList() {
  const list = document.getElementById('albumList');
  list.innerHTML = state.albums.map(a => {
    const isLive = a.status === 'capturing';
    const statusLabel = a.status === 'capturing' ? CONTENT.albumList.statusCapturing : a.status === 'scheduled' ? CONTENT.albumList.statusScheduled : CONTENT.albumList.statusDone;
    const filesText = a.status === 'scheduled' ? '' : fileCountsHtml(a.videoCount, a.photoCount);
    const dates = captureDatesText(a.status, a.start, a.end);
    return `
      <div class="album-row ${isLive ? 'live' : ''}">
        <div class="info" data-open="${a.id}">
          <div class="name">${a.name}</div>
          <div class="dates">${dates}</div>
        </div>
        <div class="album-row-meta">
          <div class="files">${filesText}</div>
          <div class="album-row-status-actions">
            <div class="status ${isLive ? 'live' : ''}">${statusLabel}</div>
            <div class="row-actions">
              <button data-settings="${a.id}" class="icon-btn" aria-label="Album settings"><i class="icon-settings"></i></button>
              <button data-delalbum="${a.id}" class="icon-btn" aria-label="Delete album"><i class="icon-trash"></i></button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  list.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => openAlbum(el.dataset.open)));
  list.querySelectorAll('[data-settings]').forEach(el => el.addEventListener('click', () => openAlbumForm(el.dataset.settings)));
  list.querySelectorAll('[data-delalbum]').forEach(el => el.addEventListener('click', () => deleteAlbum(el.dataset.delalbum)));
  renderIcons(list);
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Always exactly 3 letters (e.g. "Sep"), regardless of the visitor's
// browser language - the built-in Intl formatter gives "Sept" for
// September under an en-GB locale, so it's built from a fixed list instead.
function fmtShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}, ${d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`;
}

// "1 file" vs "2 files" - avoids the app reading "1 files"/"1 videos" etc.
function pluralize(count, singular, plural) {
  return count === 1 ? singular : (plural || singular + 's');
}

// The two bits of capture info the main list and Deleted Files both show, in
// one place so the two lists can't drift apart.
function fileCountsHtml(videoCount, photoCount) {
  const videos = videoCount || 0;
  const photos = photoCount || 0;
  const total = videos + photos;
  return `<span class="bold">${total} ${pluralize(total, 'file')}</span> <span class="muted">(${videos} ${pluralize(videos, 'video')}/${photos} ${pluralize(photos, 'photo')})</span>`;
}
function captureDatesText(status, start, end) {
  return status === 'capturing' ? `Started ${fmtShort(start)}` : `${fmtShort(start)} → ${fmtShort(end)}`;
}

async function deleteAlbum(albumId) {
  const album = state.albums.find(a => a.id === albumId);
  showConfirm(fill(CONTENT.albumForm.deleteConfirm, { name: album ? album.name : 'this capture' }), async () => {
    await api(`/albums/${albumId}`, { method: 'DELETE' });
    showAlbums(state.currentClientId);
    showToast(CONTENT.videos.albumDeletedToast, async () => {
      await api(`/albums/${albumId}/restore`, { method: 'POST' });
      showAlbums(state.currentClientId);
    });
  });
}

// --- New album / settings form (shared) ---
document.getElementById('newAlbumBtn').addEventListener('click', () => openAlbumForm(null));
document.getElementById('backFromFormBtn').addEventListener('click', returnFromForm);

// Where "back" (and Save, End Capture Now, and Reset below) should land:
// the main capture list, unless this form was opened via the cog on an
// already-open capture's own toolbar, in which case it returns there
// instead of dropping back out to the list.
function returnFromForm() {
  const { clientId, albumId, origin } = state.formTarget;
  if (origin === 'capture' && albumId) openAlbum(albumId);
  else showAlbums(clientId);
}

function openAlbumForm(albumId, origin = 'albums') {
  const album = albumId ? state.albums.find(a => a.id === albumId) : null;
  state.formTarget = { clientId: state.currentClientId, albumId, origin };
  document.getElementById('formTitle').textContent = album ? CONTENT.albumForm.titleEdit : CONTENT.albumForm.titleNew;
  document.getElementById('formName').value = album ? album.name : '';
  state.formStartVal = album && album.start ? fmtShort(album.start) : '';
  state.formEndVal = album && album.end ? fmtShort(album.end) : '';
  state.formStartDate = album && album.start ? new Date(album.start) : null;
  state.formEndDate = album && album.end ? new Date(album.end) : null;
  state.formStartIsNow = false;

  // Start is locked once the capture has actually begun - whether it's
  // still running or already finished. Only a truly untouched, still
  // "scheduled" capture has an editable start time.
  const startLocked = album && album.status !== 'scheduled';
  const endLocked = album && album.status === 'done';
  document.getElementById('formStartField').textContent = state.formStartVal || CONTENT.albumForm.startPlaceholder;
  document.getElementById('formEndField').textContent = state.formEndVal || CONTENT.albumForm.endPlaceholder;
  document.getElementById('formStartField').disabled = !!startLocked;
  document.getElementById('formEndField').disabled = !!endLocked;
  document.getElementById('formStartLockedNote').style.display = startLocked ? 'block' : 'none';
  document.getElementById('formEndLockedNote').style.display = endLocked ? 'block' : 'none';
  document.getElementById('endCaptureNowLink').style.display = album && album.status === 'capturing' ? 'block' : 'none';
  // Nothing to reset yet on a capture that doesn't exist as a record until Save.
  document.getElementById('resetMarksLink').style.display = album ? 'block' : 'none';
  document.getElementById('saveFormBtn').textContent = album ? CONTENT.albumForm.saveButtonEdit : CONTENT.albumForm.saveButtonNew;
  showScreen('albumFormView');
}

document.getElementById('formStartField').addEventListener('click', () => { if (!event.target.disabled) openPicker('start'); });
document.getElementById('formEndField').addEventListener('click', () => { if (!event.target.disabled) openPicker('end'); });

document.getElementById('saveFormBtn').addEventListener('click', async () => {
  const name = document.getElementById('formName').value.trim();
  if (!name) {
    showAlert(CONTENT.albumForm.missingNameWarning);
    return;
  }
  if (!state.formStartDate || !state.formEndDate) {
    showAlert(CONTENT.albumForm.missingDatesWarning);
    return;
  }
  if (state.formEndDate <= state.formStartDate) {
    showAlert(CONTENT.albumForm.endBeforeStartWarning);
    return;
  }
  const doSave = async () => {
    const { clientId, albumId } = state.formTarget;
    const body = { name };
    if (state.formStartIsNow) body.startNow = true;
    else if (state.formStartDate) body.start = state.formStartDate.toISOString();
    if (state.formEndDate) body.end = state.formEndDate.toISOString();

    if (albumId) await api(`/albums/${albumId}`, { method: 'PATCH', body: JSON.stringify(body) });
    else await api(`/clients/${clientId}/albums`, { method: 'POST', body: JSON.stringify(body) });
    returnFromForm();
    showToast(CONTENT.albumForm.savedToast, null);
  };

  if (state.formStartDate && state.formEndDate) {
    const diffDays = (state.formEndDate - state.formStartDate) / (1000 * 60 * 60 * 24);
    if (diffDays > 3) {
      showConfirm(fill(CONTENT.albumForm.longCaptureWarning, { days: Math.round(diffDays) }), doSave);
      return;
    }
  }
  doSave();
});

document.getElementById('endCaptureNowLink').addEventListener('click', () => {
  const { albumId } = state.formTarget;
  showConfirm(CONTENT.albumForm.endCaptureConfirm, async () => {
    try {
      await api(`/albums/${albumId}/stop`, { method: 'POST' });
      returnFromForm();
      showToast(CONTENT.albumForm.captureEndedToast, null);
    } catch {
      showAlert(CONTENT.albumForm.endCaptureFailedWarning);
    }
  });
});

// Clears every item's starred/"do not use" mark for this capture back to
// default - a deliberate, explicit reset (Select All/None used to make
// something like this a single accidental click away from wiping a whole
// review pass, which is exactly why they were removed). Only the reset
// itself is applied - any other edits sitting in the name/start/end
// fields on this screen are discarded, same as just pressing back.
document.getElementById('resetMarksLink').addEventListener('click', () => {
  const { albumId } = state.formTarget;
  showConfirm(CONTENT.albumForm.resetMarksConfirm, async () => {
    try {
      await api(`/albums/${albumId}/reset-marks`, { method: 'POST' });
      returnFromForm();
      showToast(CONTENT.albumForm.resetMarksToast, null);
    } catch {
      showAlert(CONTENT.albumForm.resetMarksFailedWarning);
    }
  });
});

// --- Date/time picker ---
function openPicker(field) {
  state.pickerField = field;
  document.getElementById('pickerNowLink').style.display = field === 'start' ? 'block' : 'none';
  const existing = field === 'start' ? state.formStartDate : state.formEndDate;
  // If opening the End picker for the first time (no end chosen yet) and a
  // Start has already been set, default to Start + 1 hour for convenience.
  const prefill = existing || (field === 'end' && state.formStartDate ? new Date(state.formStartDate.getTime() + 60 * 60 * 1000) : null);
  const base = prefill || new Date();
  state.calMonth = base.getMonth(); state.calYear = base.getFullYear();
  renderCalendar(prefill);
  document.getElementById('timeSelect').innerHTML = Array.from({ length: 24 }, (_, h) =>
    `<option value="${h}">${String(h).padStart(2, '0')}:00</option>`).join('');
  document.getElementById('timeSelect').value = base.getHours();
  document.getElementById('pickerModal').style.display = 'flex';
}
function renderCalendar(selectedDate) {
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('calMonthLabel').textContent = `${monthNames[state.calMonth]} ${state.calYear}`;
  const first = new Date(state.calYear, state.calMonth, 1);
  const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const showTodayAsDefault = !selectedDate; // only fall back to highlighting "today" when nothing has been chosen yet
  const grid = document.getElementById('calGrid');
  let html = ['S','M','T','W','T','F','S'].map(d => `<div class="cal-day-label">${d}</div>`).join('');
  for (let i = 0; i < first.getDay(); i++) html += '<div></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const thisDate = new Date(state.calYear, state.calMonth, d);
    const isPast = thisDate < today;
    const isToday = thisDate.getTime() === today.getTime();
    const isSelected = selectedDate && selectedDate.getFullYear() === state.calYear && selectedDate.getMonth() === state.calMonth && selectedDate.getDate() === d;
    html += `<button data-day="${d}" ${isPast ? 'disabled' : ''} class="${isSelected ? 'selected' : (isToday && showTodayAsDefault ? 'today' : '')}">${d}</button>`;
  }
  grid.innerHTML = html;
  if (selectedDate && selectedDate.getFullYear() === state.calYear && selectedDate.getMonth() === state.calMonth) {
    grid.dataset.selectedDay = selectedDate.getDate();
  } else {
    delete grid.dataset.selectedDay;
  }
  grid.querySelectorAll('button:not(:disabled)').forEach(btn => btn.addEventListener('click', () => {
    grid.querySelectorAll('button').forEach(b => b.classList.remove('selected', 'today'));
    btn.classList.add('selected');
    grid.dataset.selectedDay = btn.dataset.day;
  }));
}
document.getElementById('calPrev').addEventListener('click', () => { state.calMonth--; if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; } renderCalendar(state.pickerField === 'start' ? state.formStartDate : state.formEndDate); });
document.getElementById('calNext').addEventListener('click', () => { state.calMonth++; if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; } renderCalendar(state.pickerField === 'start' ? state.formStartDate : state.formEndDate); });
document.getElementById('pickerCancel').addEventListener('click', () => document.getElementById('pickerModal').style.display = 'none');
document.getElementById('pickerNowLink').addEventListener('click', () => {
  state.formStartVal = 'Now'; state.formStartIsNow = true; state.formStartDate = new Date();
  document.getElementById('formStartField').textContent = 'Now';
  document.getElementById('pickerModal').style.display = 'none';
  document.getElementById('saveFormBtn').textContent = CONTENT.albumForm.saveButtonStartNow;
});
document.getElementById('pickerDone').addEventListener('click', () => {
  const day = parseInt(document.getElementById('calGrid').dataset.selectedDay || new Date().getDate());
  const hour = parseInt(document.getElementById('timeSelect').value);
  const chosen = new Date(state.calYear, state.calMonth, day, hour, 0);
  const label = fmtShort(chosen.toISOString());
  if (state.pickerField === 'start') { state.formStartVal = label; state.formStartDate = chosen; state.formStartIsNow = false; document.getElementById('formStartField').textContent = label; }
  else { state.formEndVal = label; state.formEndDate = chosen; document.getElementById('formEndField').textContent = label; }
  document.getElementById('pickerModal').style.display = 'none';
});

// --- Videos grid ---
async function openAlbum(albumId) {
  state.currentAlbumId = albumId;
  const album = state.albums.find(a => a.id === albumId);
  document.getElementById('albumTitle').textContent = album.name;
  document.getElementById('albumMeta').textContent = `${fmtShort(album.start)} → ${fmtShort(album.end)}`;
  state.videos = await api(`/albums/${albumId}/videos`);
  sortVideos(document.getElementById('sortSelect').value);
  renderGrid();
  showScreen('videosView');
}
document.getElementById('backBtn').addEventListener('click', () => showAlbums(state.currentClientId));
document.getElementById('sortSelect').addEventListener('change', e => { sortVideos(e.target.value); renderGrid(); });
document.getElementById('sizeToggle').addEventListener('click', () => {
  state.gridSize = state.gridSize === 'small' ? 'large' : 'small';
  document.getElementById('sizeToggle').innerHTML = state.gridSize === 'small' ? '<i class="icon-grid-large"></i>' : '<i class="icon-grid"></i>';
  renderIcons(document.getElementById('sizeToggle'));
  renderGrid();
});
// Same Capture Settings screen the gear icon on the main capture list
// opens, just reached from inside the capture itself - "back" (and Save/
// End Capture Now/Reset) returns here afterwards rather than dropping out
// to the main list, since that's where this was opened from.
document.getElementById('captureSettingsBtn').addEventListener('click', () => openAlbumForm(state.currentAlbumId, 'capture'));

function sortVideos(mode) {
  if (mode === 'newest') state.videos.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  else if (mode === 'oldest') state.videos.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  else state.videos.sort((a, b) => a.tagger.localeCompare(b.tagger));
}

// "9.45pm, 23/09/26" - matches the style used for the card meta row.
function formatCardMeta(timestamp) {
  const d = new Date(timestamp);
  let h = d.getHours();
  const ampm = h >= 12 ? 'pm' : 'am';
  h = h % 12 || 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = String(d.getFullYear()).slice(-2);
  return `${h}.${m}${ampm}, ${day}/${month}/${year}`;
}

function renderGrid() {
  const grid = document.getElementById('videoGrid');
  grid.className = 'video-grid' + (state.gridSize === 'large' ? ' large' : '');
  grid.innerHTML = state.videos.map((v, idx) => `
    <div class="video-card ${v.mark || ''}">
      <div class="thumb" data-idx="${idx}">
        ${v.previewUrl ? (v.type === 'photo'
          ? `<img class="thumb-media" src="${v.previewUrl}" loading="lazy" alt="">`
          : `<video class="thumb-media" src="${v.previewUrl}#t=0.1" preload="metadata" muted playsinline></video>`) : ''}
        ${v.type === 'photo' ? '' : '<i class="icon-play"></i><div class="video-badge"><i class="icon-video-badge"></i></div>'}
      </div>
      <div class="card-footer">
        <div class="card-meta-row">
          <span class="card-tagger">@${v.tagger}</span>
          <span class="card-time">${formatCardMeta(v.timestamp)}</span>
        </div>
        <div class="card-actions">
          <button data-dl="${idx}" aria-label="Download"><i class="icon-download"></i></button>
          <button data-star="${idx}" class="${v.mark==='save'?'active':''}" aria-label="Toggle starred"><i class="icon-star"></i></button>
          <button data-nouse="${idx}" class="${v.mark==='delete'?'marked':''}" aria-label="Toggle do not use"><i class="icon-ban"></i></button>
          <button data-trash="${idx}" aria-label="Delete"><i class="icon-trash"></i></button>
        </div>
      </div>
    </div>`).join('');

  grid.querySelectorAll('.thumb').forEach(el => el.addEventListener('click', () => openPreview(parseInt(el.dataset.idx))));
  grid.querySelectorAll('[data-star]').forEach(el => el.addEventListener('click', async e => {
    e.stopPropagation();
    const v = state.videos[el.dataset.star];
    v.mark = v.mark === 'save' ? null : 'save';
    syncCardButtons(el.closest('.video-card'), v);
    updateActionButtons();
    await api(`/videos/${v.id}/mark`, { method: 'PATCH', body: JSON.stringify({ mark: v.mark }) });
  }));
  // "Do not use" - flags an item without deleting it, the same mark the D
  // key already used on the grid's preview (bulk-deletable later via
  // "Delete marked" in the toolbar). Real, immediate deletion stays on the
  // trash button below, unchanged.
  grid.querySelectorAll('[data-nouse]').forEach(el => el.addEventListener('click', async e => {
    e.stopPropagation();
    const v = state.videos[el.dataset.nouse];
    v.mark = v.mark === 'delete' ? null : 'delete';
    syncCardButtons(el.closest('.video-card'), v);
    updateActionButtons();
    await api(`/videos/${v.id}/mark`, { method: 'PATCH', body: JSON.stringify({ mark: v.mark }) });
  }));
  grid.querySelectorAll('[data-trash]').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); deleteSingle(parseInt(el.dataset.trash)); }));
  grid.querySelectorAll('[data-dl]').forEach(el => el.addEventListener('click', async e => {
    e.stopPropagation();
    const v = state.videos[el.dataset.dl];
    const { url } = await api(`/videos/${v.id}/download-url?download=1`);
    triggerDownload(url);
  }));
  updateActionButtons();
  renderIcons(grid);
}

// Keeps a card's border and its star/"do not use" buttons in sync with its
// mark - used wherever a card's mark changes, since it's one field that can
// only ever be one thing at a time (starring something marked "do not use"
// clears the "do not use" mark, and vice versa).
function syncCardButtons(cardEl, v) {
  cardEl.className = 'video-card ' + (v.mark || '');
  cardEl.querySelector('[data-star]')?.classList.toggle('active', v.mark === 'save');
  cardEl.querySelector('[data-nouse]')?.classList.toggle('marked', v.mark === 'delete');
}
// Same idea, from the modal: update the one matching grid card in place
// rather than renderGrid(), which rebuilds every card's HTML from scratch
// and made every video on the page flash/reload each time something was
// marked from the modal (the grid's own star/"do not use" buttons already
// avoided this via syncCardButtons above - this is that same fix, just
// looked up by index since the modal isn't the card being clicked).
function syncGridCardAt(idx, v) {
  const starBtn = document.querySelector(`#videoGrid [data-star="${idx}"]`);
  if (starBtn) syncCardButtons(starBtn.closest('.video-card'), v);
  updateActionButtons();
}

function updateActionButtons() {
  document.getElementById('downloadAllBtn').style.display = state.videos.length ? 'inline-flex' : 'none';

  const starred = state.videos.filter(v => v.mark === 'save').length;
  const dlBtn = document.getElementById('downloadStarredBtn');
  dlBtn.style.display = starred ? 'inline-flex' : 'none';
  document.getElementById('starredCount').textContent = starred;

  const marked = state.videos.filter(v => v.mark === 'delete').length;
  const trashBtn = document.getElementById('deleteMarkedBtn');
  trashBtn.style.display = marked ? 'inline-flex' : 'none';
  document.getElementById('markedCount').textContent = marked;
}

async function deleteSingle(idx) {
  const v = state.videos[idx];
  await api(`/videos/${v.id}/delete`, { method: 'POST' });
  state.videos.splice(idx, 1);
  renderGrid();
  showToast(CONTENT.videos.deleteSingleToast, async () => {
    await api(`/videos/${v.id}/restore`, { method: 'POST' });
    state.videos.push(v);
    sortVideos(document.getElementById('sortSelect').value);
    renderGrid();
  });
}

document.getElementById('downloadAllBtn').addEventListener('click', () => {
  const count = state.videos.length;
  showConfirm(fill(CONTENT.videos.downloadAllConfirm, { count }), () => {
    const album = state.albums.find(a => a.id === state.currentAlbumId);
    downloadFile(`/albums/${state.currentAlbumId}/download-all-zip`, `${slugifyFilename(album && album.name)}.zip`)
      .catch(() => showToast(CONTENT.videos.downloadFailedToast, null));
  });
});
document.getElementById('downloadStarredBtn').addEventListener('click', () => {
  const count = state.videos.filter(v => v.mark === 'save').length;
  showConfirm(fill(CONTENT.videos.downloadStarredConfirm, { count }), () => {
    // This is our own /api route, which needs our login header - a plain
    // window.open() can't attach that, so the server was rejecting it
    // with "Not authenticated". downloadFile() fetches it properly
    // instead (see its definition, by the api() helper, for why).
    const album = state.albums.find(a => a.id === state.currentAlbumId);
    downloadFile(`/albums/${state.currentAlbumId}/download-starred-zip`, `${slugifyFilename(album && album.name)}.zip`)
      .catch(() => showToast(CONTENT.videos.downloadFailedToast, null));
  });
});
document.getElementById('deleteMarkedBtn').addEventListener('click', () => {
  const marked = state.videos.filter(v => v.mark === 'delete');
  showConfirm(fill(CONTENT.videos.deleteMarkedConfirm, { count: marked.length }), () => {
    // Each delete means moving a file within storage, about a second apiece, so
    // waiting for all of them left the grid frozen for ages. The items leave
    // the grid straight away and the real work carries on in the background.
    const albumId = state.currentAlbumId;
    state.videos = state.videos.filter(v => v.mark !== 'delete');
    renderGrid();
    showToast(fill(CONTENT.videos.deleteMultipleToast, { count: marked.length }), null);
    deleteInBackground(marked, albumId);
  });
});

// Refreshing or closing the page mid-way would abandon whatever hasn't been
// sent yet, so the browser is asked to confirm while any are outstanding.
let pendingDeletes = 0;
window.addEventListener('beforeunload', e => {
  if (pendingDeletes > 0) { e.preventDefault(); e.returnValue = ''; }
});

async function deleteInBackground(videos, albumId) {
  pendingDeletes += videos.length;
  const queue = videos.slice();
  const failed = [];
  // A few at a time rather than one by one - quicker, without flooding storage.
  const worker = async () => {
    while (queue.length) {
      const v = queue.shift();
      try { await api(`/videos/${v.id}/delete`, { method: 'POST' }); } catch { failed.push(v); }
      pendingDeletes--;
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  if (!failed.length) return;
  showAlert(`${failed.length} of ${videos.length} files couldn't be deleted and have been put back. Please try again.`);
  if (state.currentAlbumId === albumId) {
    try {
      state.videos = await api(`/albums/${albumId}/videos`);
      sortVideos(document.getElementById('sortSelect').value);
      renderGrid();
    } catch {}
  }
}

// --- Unified preview / review modal ---
function openPreview(idx) {
  state.previewMode = 'grid'; state.previewIdx = idx; state.modalOpen = true;
  document.getElementById('previewActionsNormal').style.display = 'flex';
  document.getElementById('previewActionsDeleted').style.display = 'none';
  document.getElementById('previewHintRow').style.display = 'block';
  renderPreview();
  document.getElementById('previewModal').style.display = 'flex';
  syncPreviewCardWidth();
}
// Same modal, opened from Deleted Files: no save/delete marking (nothing
// to mark on an already-deleted item), just a Restore button, but still
// browsable with prev/next like the main grid.
function openDeletedPreview(idx) {
  state.previewMode = 'deleted'; state.previewIdx = idx; state.modalOpen = true;
  document.getElementById('previewActionsNormal').style.display = 'none';
  document.getElementById('previewActionsDeleted').style.display = 'flex';
  document.getElementById('previewHintRow').style.display = 'none';
  renderPreview();
  document.getElementById('previewModal').style.display = 'flex';
  syncPreviewCardWidth();
}
function currentPreviewList() { return state.previewMode === 'grid' ? state.videos : state.deletedVideos; }
// Modal equivalent of the grid's syncCardButtons - one mark, so starring
// clears "do not use" and vice versa.
function syncPreviewButtons(v) {
  document.getElementById('previewStarBtn').classList.toggle('active', v.mark === 'save');
  document.getElementById('previewNoUseBtn').classList.toggle('marked', v.mark === 'delete');
  document.getElementById('previewCard').className = 'modal-card ' + (v.mark || '');
}
function renderPreview() {
  const list = currentPreviewList();
  const v = list[state.previewIdx];
  document.getElementById('previewCounter').textContent = `${state.previewIdx + 1}/${list.length}`;
  document.getElementById('previewTagger').textContent = `@${v.tagger} • ${formatCardMeta(v.timestamp)}`;
  syncPreviewButtons(v);
  const videoEl = document.getElementById('previewVideoEl');
  const imageEl = document.getElementById('previewImageEl');
  const playBtn = document.getElementById('previewPlayBtn');
  const videoControls = document.getElementById('previewVideoControls');
  const seek = document.getElementById('previewSeek');
  const isPhoto = v.type === 'photo';
  videoEl.style.display = isPhoto ? 'none' : '';
  imageEl.style.display = isPhoto ? '' : 'none';
  videoEl.pause();
  // Clears the OLD video's frame immediately - fetching the new item's
  // link below takes a moment, and until it resolves this only pauses
  // the previous item, leaving its last frame sitting on screen. It then
  // jumps to the new one the instant the src is actually set, which
  // reads as a flash of the wrong video before the right one appears.
  videoEl.removeAttribute('src');
  videoEl.load();
  playBtn.style.display = isPhoto ? 'none' : 'flex'; // a fresh video always starts paused
  videoControls.style.display = isPhoto ? 'none' : '';
  seek.value = 0;
  seek.style.setProperty('--progress', '0%');
  document.getElementById('previewTimeDisplay').textContent = '0:00 / 0:00';
  if (!isPhoto) showVideoControls(false); // paused state - stay visible, no auto-hide
  loadPreviewMedia(v, isPhoto ? imageEl : videoEl, isPhoto);
}

// Points the modal's <video>/<img> at this item's file.
// The grid already has a working link for every item (v.previewUrl, good
// for an hour), so this uses it straight away instead of first waiting on
// a network round trip to ask the server for a link - that wait was a big
// part of the blank moment before a video showed. "#t=0.1" makes the
// browser decode and show an early frame rather than sitting black.
// If that link has gone stale (page left open for many hours) or is
// missing, it falls back to fetching a fresh one. Either way it ignores a
// reply that arrives after you've already moved to another item.
function loadPreviewMedia(v, el, isPhoto) {
  const setSrc = url => { el.src = isPhoto ? url : `${url}#t=0.1`; };
  const fetchFresh = () => {
    el.onerror = null; // no retry loop if the fresh link fails too
    api(`/videos/${v.id}/download-url`).then(({ url }) => {
      if (currentPreviewList()[state.previewIdx] === v) setSrc(url);
    }).catch(() => {});
  };
  if (!v.previewUrl) { fetchFresh(); return; }
  el.onerror = fetchFresh;
  setSrc(v.previewUrl);
}
// Big centre play button: click to start, and it hides itself while
// playing and comes back when paused or when playback finishes - covers
// both this button and the Space-bar shortcut, since both end up
// triggering these same native video events.
document.getElementById('previewPlayBtn').addEventListener('click', () => {
  document.getElementById('previewVideoEl').play();
});
document.getElementById('previewVideoEl').addEventListener('play', () => {
  document.getElementById('previewPlayBtn').style.display = 'none';
});
['pause', 'ended'].forEach(evt => {
  document.getElementById('previewVideoEl').addEventListener(evt, () => {
    if (document.getElementById('previewVideoEl').style.display !== 'none') {
      document.getElementById('previewPlayBtn').style.display = 'flex';
    }
  });
});

// --- Video scrubber / controls bar ---
// "0:09" not "0:00:09" - these are short Story clips, never long enough
// to need an hours place.
function formatPlaybackTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

let controlsHideTimer = null;
// autoHide: true while playing (fades out after a couple of seconds of no
// interaction, like any video player); false while paused, so the
// scrubber stays put - matters most on a phone, which has no hover to
// bring it back.
function showVideoControls(autoHide) {
  const controls = document.getElementById('previewVideoControls');
  if (controls.style.display === 'none') return; // photo - nothing to show
  controls.classList.add('visible');
  clearTimeout(controlsHideTimer);
  if (autoHide) {
    controlsHideTimer = setTimeout(() => controls.classList.remove('visible'), 2500);
  }
}

const previewVideoEl = document.getElementById('previewVideoEl');
const previewSeek = document.getElementById('previewSeek');

// Keeps #previewCard's width matched to the media wrap's own (correctly
// 9:16-shaped) rendered width - see the long comment by #previewCard in
// styles.css for why this has to be done here rather than in CSS alone.
//
// The card's padding and border have to be added back on top of the
// wrap's own width here, not just copied straight across - box-sizing:
// border-box (set globally) means a plain width assignment eats the
// card's own padding/border out of that same number, leaving the wrap
// less room than it actually needs. Left as a plain copy, that fed back
// into the wrap's own size, converging on a card barely wider than the
// media - squeezing the padding down until the save/"do not use" border
// sat almost flush against the image, effectively invisible.
function syncPreviewCardWidth() {
  const card = document.getElementById('previewCard');
  const wrapWidth = document.getElementById('previewMediaWrap').getBoundingClientRect().width;
  const cs = getComputedStyle(card);
  const chrome = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
  card.style.width = `${wrapWidth + chrome}px`;
}
// The observer covers ongoing changes (window resize, browser zoom); it
// doesn't reliably fire its very first notification for an element that
// started out under display:none (as the wrap does, inside the modal,
// before it's ever opened) in every browser, so openPreview/
// openDeletedPreview also call syncPreviewCardWidth() directly right after
// showing the modal, rather than depending on the observer for that.
new ResizeObserver(syncPreviewCardWidth).observe(document.getElementById('previewMediaWrap'));

previewVideoEl.addEventListener('loadedmetadata', () => {
  previewSeek.max = previewVideoEl.duration || 0;
  document.getElementById('previewTimeDisplay').textContent =
    `0:00 / ${formatPlaybackTime(previewVideoEl.duration)}`;
});
previewVideoEl.addEventListener('timeupdate', () => {
  if (!previewVideoEl.duration) return;
  previewSeek.value = previewVideoEl.currentTime;
  previewSeek.style.setProperty('--progress', `${(previewVideoEl.currentTime / previewVideoEl.duration) * 100}%`);
  document.getElementById('previewTimeDisplay').textContent =
    `${formatPlaybackTime(previewVideoEl.currentTime)} / ${formatPlaybackTime(previewVideoEl.duration)}`;
});
previewSeek.addEventListener('input', () => {
  previewVideoEl.currentTime = previewSeek.value;
  showVideoControls(!previewVideoEl.paused);
});
// Clicking anywhere on the video toggles play/pause - except the controls
// bar overlaid on the bottom, which sits on top and catches its own
// clicks first, so this never fires for those.
previewVideoEl.addEventListener('click', () => {
  if (previewVideoEl.paused) previewVideoEl.play(); else previewVideoEl.pause();
});
previewVideoEl.addEventListener('play', () => showVideoControls(true));
['pause', 'ended'].forEach(evt => previewVideoEl.addEventListener(evt, () => showVideoControls(false)));
// Reveals the controls bar on touch/mouse activity - mainly for touch,
// which has no CSS :hover to fall back on.
document.getElementById('previewMediaWrap').addEventListener('mousemove', () => showVideoControls(!previewVideoEl.paused));
document.getElementById('previewMediaWrap').addEventListener('touchstart', () => showVideoControls(!previewVideoEl.paused));

document.getElementById('previewMuteBtn').addEventListener('click', e => {
  e.stopPropagation();
  previewVideoEl.muted = !previewVideoEl.muted;
  const btn = document.getElementById('previewMuteBtn');
  btn.innerHTML = `<i class="icon-${previewVideoEl.muted ? 'volume-mute' : 'volume'}"></i>`;
  renderIcons(btn);
});
document.getElementById('previewFullscreenBtn').addEventListener('click', e => {
  e.stopPropagation();
  const wrap = document.getElementById('previewMediaWrap');
  if (document.fullscreenElement) document.exitFullscreen();
  else wrap.requestFullscreen?.().catch(() => {}); // some browsers/embeds refuse it - fine either way
});
function navPreview(dir) {
  const len = currentPreviewList().length;
  state.previewIdx = dir === 'next' ? (state.previewIdx + 1) % len : (state.previewIdx - 1 + len) % len;
  renderPreview();
}
document.getElementById('prevArrow').addEventListener('click', () => navPreview('prev'));
document.getElementById('nextArrow').addEventListener('click', () => navPreview('next'));
document.getElementById('previewStarBtn').addEventListener('click', async () => {
  const v = state.videos[state.previewIdx];
  v.mark = v.mark === 'save' ? null : 'save';
  // Same reason as the grid's star button: don't call renderPreview() here
  // - it re-fetches a download link and resets the <video> element's src,
  // which would restart playback from the beginning every time you star
  // something mid-video. Just update the two things that actually changed.
  syncPreviewButtons(v);
  await api(`/videos/${v.id}/mark`, { method: 'PATCH', body: JSON.stringify({ mark: v.mark }) });
  syncGridCardAt(state.previewIdx, v);
});
// "Do not use" - flags the item, same as the grid's own toggle button:
// click again to clear it, and stays on the same item rather than
// advancing (that auto-advance is D's own thing, for quickly moving
// through a whole capture - a direct click just toggles this one item).
// There's no direct delete button on the modal any more; real deletion
// only happens from the grid, or in bulk from marked items via "Delete
// marked" in the toolbar.
document.getElementById('previewNoUseBtn').addEventListener('click', async () => {
  const v = state.videos[state.previewIdx];
  v.mark = v.mark === 'delete' ? null : 'delete';
  syncPreviewButtons(v);
  await api(`/videos/${v.id}/mark`, { method: 'PATCH', body: JSON.stringify({ mark: v.mark }) });
  syncGridCardAt(state.previewIdx, v);
});
document.getElementById('previewDlBtn').addEventListener('click', async () => {
  const v = currentPreviewList()[state.previewIdx];
  const { url } = await api(`/videos/${v.id}/download-url?download=1`);
  triggerDownload(url);
});
document.getElementById('previewRestoreBtn').addEventListener('click', async () => {
  const v = state.deletedVideos[state.previewIdx];
  await api(`/videos/${v.id}/restore`, { method: 'POST' });
  closePreview();
  refreshDeletedFiles();
});
// Hiding the modal doesn't stop the <video> inside it - without the pause,
// a clip that was playing carries on (audio and all) behind the closed modal.
function closePreview() {
  document.getElementById('previewVideoEl').pause();
  document.getElementById('previewModal').style.display = 'none';
  state.modalOpen = false;
}
document.getElementById('closePreview').addEventListener('click', closePreview);
document.getElementById('previewModal').addEventListener('click', e => { if (e.target.id === 'previewModal') closePreview(); });
document.getElementById('previewCard').addEventListener('click', e => e.stopPropagation());

// No auto-advance anywhere any more (this used to move on to the next item
// - a leftover from an earlier, more automatic review mode). S/D just set
// the current item's mark and stay put, same as clicking the star/"do not
// use" buttons does (those toggle on a second press; these don't, matching
// how S/D worked before, just without the advance).
// Toggles, same as clicking the star/"do not use" buttons does - pressing
// S or D again on an already-marked item clears it back to unmarked.
async function markCurrent(mark) {
  if (state.previewMode !== 'grid') return;
  const v = state.videos[state.previewIdx];
  v.mark = v.mark === mark ? null : mark;
  syncPreviewButtons(v);
  await api(`/videos/${v.id}/mark`, { method: 'PATCH', body: JSON.stringify({ mark: v.mark }) });
  syncGridCardAt(state.previewIdx, v);
}
document.addEventListener('keydown', e => {
  if (!state.modalOpen) return;
  const video = document.getElementById('previewVideoEl');
  const k = e.key.toLowerCase();
  // Browsing and playback work in both modes; only save/delete marking
  // (there's nothing to mark on an already-deleted item) stays grid-only.
  if (e.key === 'Escape') { closePreview(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); navPreview('next'); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); navPreview('prev'); }
  else if (e.key === ' ') { e.preventDefault(); if (video.style.display !== 'none') video.paused ? video.play() : video.pause(); }
  else if (e.key === 'ArrowLeft') { if (video.style.display !== 'none') video.currentTime = Math.max(0, video.currentTime - 5); }
  else if (e.key === 'ArrowRight') { if (video.style.display !== 'none') video.currentTime += 5; }
  else if (state.previewMode === 'grid' && k === 's') markCurrent('save');
  else if (state.previewMode === 'grid' && k === 'd') markCurrent('delete');
});

// --- Deleted files ---
// Two levels: pick which capture (album) has deleted items, then browse
// that album's deleted items - avoids one unorganised list across every
// capture a client has ever run.
document.getElementById('deletedFilesBtn').addEventListener('click', showDeletedFiles);
document.getElementById('backFromDeletedBtn').addEventListener('click', () => {
  if (state.deletedAlbumId) { state.deletedAlbumId = null; renderDeletedAlbumList(); }
  // Reload (not just show) the main list - restores made in here change it.
  else showAlbums(state.currentClientId);
});

async function showDeletedFiles() {
  showScreen('deletedView');
  state.deletedClientName = state.clients.find(c => c.id === state.currentClientId).name;
  state.deletedAlbumId = null;
  await refreshDeletedFiles();
}

// Re-fetches and re-renders wherever the user currently is (the album list,
// or inside one album's items) - used after any restore, so a restore
// doesn't always bounce back out to the top level.
async function refreshDeletedFiles() {
  const videos = await api(`/clients/${state.currentClientId}/deleted-videos`);
  const groups = {};
  videos.forEach(v => {
    if (!groups[v.albumId]) groups[v.albumId] = { name: v.albumName, albumDeleted: v.albumDeleted, status: v.albumStatus, start: v.albumStart, end: v.albumEnd, videos: [] };
    groups[v.albumId].videos.push(v);
  });
  // Newest first, same as the main grid. The preview modal steps through
  // this same order, so what you click through matches what you see.
  Object.values(groups).forEach(g => g.videos.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  state.deletedGroups = groups;

  if (state.deletedAlbumId && groups[state.deletedAlbumId]) renderDeletedAlbumDetail(state.deletedAlbumId);
  else { state.deletedAlbumId = null; renderDeletedAlbumList(); }
}

function renderDeletedAlbumList() {
  // '' (not 'block') so the .album-list class's flex layout and gap apply.
  document.getElementById('deletedAlbumList').style.display = '';
  document.getElementById('deletedGroups').style.display = 'none';
  document.getElementById('deletedClientTitle').textContent = `${state.deletedClientName} ${CONTENT.deletedFiles.titleSuffix}`;

  const wrap = document.getElementById('deletedAlbumList');
  // Most recently started capture first.
  const entries = Object.entries(state.deletedGroups)
    .sort(([, a], [, b]) => new Date(b.start || 0) - new Date(a.start || 0));

  if (entries.length === 0) {
    wrap.innerHTML = `<div class="meta-text">${CONTENT.deletedFiles.emptyNote || 'Nothing here yet.'}</div>`;
    return;
  }

  const restoreLabel = CONTENT.deletedFiles.restoreCaptureButton;
  wrap.innerHTML = entries.map(([albumId, group]) => {
    const videoCount = group.videos.filter(v => v.type === 'video').length;
    const photoCount = group.videos.filter(v => v.type === 'photo').length;
    const dates = group.start ? captureDatesText(group.status, group.start, group.end) : '';
    // Only a wholly-deleted capture can be restored as a capture. The other
    // rows get an invisible copy of the same button instead, so the file
    // counts line up in every row whatever the button's wording is.
    const restoreBtn = group.albumDeleted
      ? `<button data-restore-album="${albumId}" class="btn-small">${restoreLabel}</button>`
      : `<button class="btn-small" style="visibility:hidden" tabindex="-1" aria-hidden="true">${restoreLabel}</button>`;
    return `
      <div class="album-row">
        <div class="info" data-open-deleted-album="${albumId}">
          <div class="name">${group.name}</div>
          <div class="dates">${dates}</div>
        </div>
        <div class="album-row-meta">
          <div class="files">${fileCountsHtml(videoCount, photoCount)}</div>
          <div class="album-row-status-actions">${restoreBtn}</div>
        </div>
      </div>`;
  }).join('');

  wrap.querySelectorAll('[data-open-deleted-album]').forEach(el => el.addEventListener('click', () => renderDeletedAlbumDetail(el.dataset.openDeletedAlbum)));
  wrap.querySelectorAll('[data-restore-album]').forEach(btn => btn.addEventListener('click', async e => {
    e.stopPropagation();
    await api(`/albums/${btn.dataset.restoreAlbum}/restore`, { method: 'POST' });
    refreshDeletedFiles();
  }));
}

function renderDeletedAlbumDetail(albumId) {
  const group = state.deletedGroups[albumId];
  if (!group) { renderDeletedAlbumList(); return; }

  state.deletedAlbumId = albumId;
  state.deletedVideos = group.videos; // scoped to this album - what the preview modal navigates

  document.getElementById('deletedAlbumList').style.display = 'none';
  document.getElementById('deletedClientTitle').textContent = group.name;
  const wrap = document.getElementById('deletedGroups');
  wrap.style.display = 'block';

  wrap.innerHTML = `
    <div class="deleted-group">
      ${group.albumDeleted ? `
        <div class="deleted-group-header">
          <div></div>
          <button data-restore-album="${albumId}" class="btn-small">${CONTENT.deletedFiles.restoreCaptureButton}</button>
        </div>` : ''}
      <div class="video-grid">
        ${group.videos.map(v => `
          <div class="video-card">
            <div class="thumb" data-preview="${v.id}">
              ${v.previewUrl ? (v.type === 'photo'
                ? `<img class="thumb-media" src="${v.previewUrl}" loading="lazy" alt="">`
                : `<video class="thumb-media" src="${v.previewUrl}#t=0.1" preload="metadata" muted playsinline></video>`) : ''}
              ${v.type === 'photo' ? '' : '<i class="icon-play"></i><div class="video-badge"><i class="icon-video-badge"></i></div>'}
            </div>
            <div class="card-footer">
              <div class="card-meta-row">
                <span class="card-tagger">@${v.tagger}</span>
                <span class="card-time">${formatCardMeta(v.timestamp)}</span>
              </div>
              ${group.albumDeleted ? '' : `<button data-restore-video="${v.id}" class="btn-restore"><i class="icon-restore"></i>${CONTENT.deletedFiles.restoreButton}</button>`}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  wrap.querySelectorAll('.thumb[data-preview]').forEach(el => el.addEventListener('click', () => {
    const idx = state.deletedVideos.findIndex(v => v.id === el.dataset.preview);
    if (idx !== -1) openDeletedPreview(idx);
  }));
  wrap.querySelectorAll('[data-restore-album]').forEach(btn => btn.addEventListener('click', async () => {
    await api(`/albums/${btn.dataset.restoreAlbum}/restore`, { method: 'POST' });
    refreshDeletedFiles();
  }));
  wrap.querySelectorAll('[data-restore-video]').forEach(btn => btn.addEventListener('click', async () => {
    await api(`/videos/${btn.dataset.restoreVideo}/restore`, { method: 'POST' });
    refreshDeletedFiles();
  }));
  renderIcons(wrap);
}

// --- Toasts & confirm ---
function showToast(label, onUndo) {
  const t = document.createElement('div');
  t.className = 'toast';
  const span = document.createElement('span'); span.textContent = label;
  t.appendChild(span);
  if (onUndo) {
    const undo = document.createElement('button');
    undo.className = 'undo-btn'; undo.textContent = CONTENT.videos.undoLink;
    undo.addEventListener('click', () => { onUndo(); t.remove(); });
    t.appendChild(undo);
  }
  document.getElementById('toastHolder').appendChild(t);
  setTimeout(() => t.remove(), 4000);
}
function showAlert(text) {
  document.getElementById('alertText').textContent = text;
  document.getElementById('alertModal').style.display = 'flex';
}
document.getElementById('alertOkBtn').addEventListener('click', () => document.getElementById('alertModal').style.display = 'none');

function showConfirm(text, onYes) {
  document.getElementById('confirmText').textContent = text;
  document.getElementById('confirmModal').style.display = 'flex';
  const yesBtn = document.getElementById('confirmYesBtn');
  const fresh = yesBtn.cloneNode(true);
  yesBtn.parentNode.replaceChild(fresh, yesBtn);
  fresh.addEventListener('click', () => { document.getElementById('confirmModal').style.display = 'none'; onYes(); });
}
document.getElementById('confirmCancelBtn').addEventListener('click', () => document.getElementById('confirmModal').style.display = 'none');

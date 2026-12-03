/* =========================================================
   Download page — logic + aapki apps, files aur links ki list
   ========================================================= */
(() => {
  'use strict';

  /* =====================================================================
     1) SITE — apni site ki info yahan badlein
     ===================================================================== */
  const SITE = {
    name: 'pcodo.in',
    tagline: 'Videos, apps and files in one clean place.',
    description: 'Download MP4 videos, Android apps and more. Direct links, no ads and no pop-ups.',
    email: '',            // apna email daalein toh "Contact" section dikhega
    showDemoFiles: true   // demo apps/files band karne hon toh false kar dein
  };

  /* =====================================================================
     2) APPS — aapke Android apps (har app ka ek entry)
        file    : files/ folder ke andar ka path (.apk)
        url     : "file" ki jagah bahar ka link (Google Drive, etc.)
        version : app ka version, jaise '1.0.0'
        icon    : optional, app icon image ka path
        color   : optional, icon ka background color (#hex)
     ===================================================================== */
  const APPS = [
    // { name: 'My App', file: 'files/my-app.apk', version: '1.0.0', size: '35 MB', date: '2026-12-03', description: 'Android app.' },
  ];

  /* =====================================================================
     3) FILES — videos aur baaki files (har file ka ek entry)
        type : video | image | document | audio | archive | app | other
               (chhod dene par extension se pata chal jayega, jaise .mp4 -> video)
        featured : true likhne par file sabse upar pin ho jayegi
     ===================================================================== */
  const FILES = [
    // { name: 'My video', file: 'files/my-video.mp4', type: 'video', size: '48 MB', date: '2026-12-03', description: 'Short description.' },
    // { name: 'Drive clip', url: 'https://drive.google.com/...', type: 'video', size: '120 MB', date: '2026-12-03' },
  ];

  /* =====================================================================
     4) LINKS — social aur app links. Khaali ('') rehne par icon inactive dikhega.
     ===================================================================== */
  const LINKS = {
    youtube: '',
    instagram: '',
    facebook: '',
    telegram: '',
    whatsapp: '',   // WhatsApp group ka invite link
    app: ''         // aapke app (APK) ka link
  };

  /* =====================================================================
     5) DEMO — design dekhne ke liye sample app aur files.
        SITE.showDemoFiles ko false karne par yeh website par nahi dikhenge.
     ===================================================================== */
  const DEMO_APPS = [
    {
      name: 'Demo app',
      file: 'files/demo-app.apk',
      version: '1.0.0',
      size: '310 B',
      date: '2026-11-30',
      description: 'Placeholder file so the Apps section is visible. Replace it with your real APK — this one will not install.'
    }
  ];

  const DEMO_FILES = [
    {
      name: 'Intro video',
      file: 'files/intro-video.mp4',
      type: 'video',
      size: '99 KB',
      date: '2026-12-02',
      featured: true,
      description: 'Five-second test clip. Use the info button to preview it before downloading.'
    },
    {
      name: 'How to use this page',
      file: 'files/guide.pdf',
      type: 'document',
      size: '5 KB',
      date: '2026-10-20',
      description: 'Two-page guide for the site owner: add files, edit the list, upload.'
    },
    {
      name: 'Starter kit',
      file: 'files/starter-kit.zip',
      type: 'archive',
      size: '646 B',
      date: '2026-09-30',
      description: 'Small zip with a readme, notes and a CSV file.'
    },
    {
      name: 'Release notes',
      file: 'files/release-notes.txt',
      type: 'document',
      size: '408 B',
      date: '2026-09-18',
      description: 'Plain-text summary of what this template includes.'
    }
  ];

  /* =====================================================================
     6) Baaki code — ise badalne ki zaroorat nahi
     ===================================================================== */
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    video:    svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z"/>'),
    image:    svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L6 20"/>'),
    document: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'),
    audio:    svg('<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    archive:  svg('<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>'),
    app:      svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    other:    svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
    download: svg('<path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>'),
    external: svg('<path d="M7 17L17 7"/><path d="M8 7h9v9"/>'),
    info:     svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>'),
    heart:    svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'),
    sun:      svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),
    moon:     svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>')
  };

  const SOCIALS = [
    { key: 'youtube', label: 'YouTube',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z"/></svg>' },
    { key: 'instagram', label: 'Instagram',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>' },
    { key: 'facebook', label: 'Facebook',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' },
    { key: 'telegram', label: 'Telegram',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>' },
    { key: 'whatsapp', label: 'WhatsApp group',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path transform="translate(7.1 7.1) scale(.41)" vector-effect="non-scaling-stroke" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' },
    { key: 'app', label: 'App',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M12 7.5v6"/><path d="M9.6 11.2L12 13.6l2.4-2.4"/><path d="M10.6 18.2h2.8"/></svg>' }
  ];

  const TYPE_LABEL = { all: 'All', video: 'Video', image: 'Image', document: 'Document', audio: 'Audio', archive: 'Archive', app: 'App', other: 'Other' };
  const TYPE_ORDER = ['video', 'image', 'document', 'audio', 'archive', 'app', 'other'];
  const EXT_TYPE = {
    mp4: 'video', mkv: 'video', webm: 'video', mov: 'video', avi: 'video',
    jpg: 'image', jpeg: 'image', png: 'image', gif: 'image', webp: 'image', svg: 'image',
    pdf: 'document', doc: 'document', docx: 'document', txt: 'document', md: 'document',
    xls: 'document', xlsx: 'document', ppt: 'document', pptx: 'document', csv: 'document',
    mp3: 'audio', wav: 'audio', m4a: 'audio', ogg: 'audio', flac: 'audio',
    zip: 'archive', rar: 'archive', '7z': 'archive', tar: 'archive', gz: 'archive',
    apk: 'app', exe: 'app', dmg: 'app'
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function parseSize(value) {
    if (typeof value === 'number') return value;
    const m = /^\s*([\d.,]+)\s*(B|KB|MB|GB|TB)?\s*$/i.exec(String(value || ''));
    if (!m) return 0;
    const unit = (m[2] || 'B').toUpperCase();
    return parseFloat(m[1].replace(/,/g, '')) * { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 }[unit];
  }
  function formatSize(bytes) {
    if (!bytes) return '';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0, v = bytes;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return (i === 0 ? Math.round(v) : Number(v.toFixed(v >= 100 ? 0 : v >= 10 ? 1 : 2))) + ' ' + units[i];
  }
  function formatDate(date) {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  }
  // "youtube.com/@pcodo" jaisa link bhi kaam kare, uske aage https:// lag jayega.
  // "files/my-app.apk" ya "/page" jaisa apna path waise hi rahega.
  function withProtocol(value) {
    const v = String(value || '').trim();
    if (!v) return '';
    if (/^[a-z][a-z0-9+.-]*:/i.test(v) || v.startsWith('//')) return v;      // http:, https:, mailto:, tel:
    if (/^(?:\.{0,2}\/|files\/)/i.test(v)) return v;                            // apna relative path
    return 'https://' + v;
  }

  // Har entry ko ek hi baar process kar lete hain.
  function prepare(entries, kind) {
    return entries.map((entry, id) => {
      const href = entry.url || entry.file || '';
      const ext = (/\.([a-z0-9]+)(?:[?#]|$)/i.exec(href) || [, ''])[1].toLowerCase();
      const type = kind === 'app' ? 'app'
        : (TYPE_LABEL[entry.type] && entry.type !== 'all' ? entry.type : (EXT_TYPE[ext] || 'other'));
      const date = entry.date ? new Date(entry.date.length === 10 ? entry.date + 'T00:00:00' : entry.date) : null;
      const valid = date && !isNaN(date);
      return {
        ...entry, id, kind, href, ext, type,
        external: Boolean(entry.url),
        featured: Boolean(entry.featured),
        bytes: parseSize(entry.size),
        date: valid ? date : null,
        isNew: valid ? (Date.now() - date.getTime()) < 21 * 864e5 : false
      };
    });
  }
  const ITEMS = prepare(SITE.showDemoFiles ? FILES.concat(DEMO_FILES) : FILES, 'file');
  const APPS_ALL = prepare(SITE.showDemoFiles ? APPS.concat(DEMO_APPS) : APPS, 'app');

  // Saved files: visitor ke browser mein hi rehte hain (localStorage).
  function loadSaved() {
    try {
      const v = JSON.parse(localStorage.getItem('dl-saved'));
      return Array.isArray(v) ? v.filter(x => typeof x === 'string') : [];
    } catch (e) { return []; }
  }
  const saved = new Set(loadSaved());
  const savedCount = () => ITEMS.filter(f => saved.has(f.href)).length;

  const state = { q: '', type: 'all', sort: 'newest', view: store.get('dl-view') === 'list' ? 'list' : 'grid' };
  const SORTS = {
    newest: (a, b) => (b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0),
    name:   (a, b) => a.name.localeCompare(b.name),
    large:  (a, b) => b.bytes - a.bytes,
    small:  (a, b) => a.bytes - b.bytes
  };

  const el = {
    apps: $('#appList'), appsSection: $('#apps'), navApps: $('#navApps'),
    list: $('#fileList'), empty: $('#empty'), emptyTitle: $('#emptyTitle'), emptyText: $('#emptyText'),
    toolbar: $('#toolbar'), count: $('#count'), chips: $('#chips'),
    search: $('#search'), searchHint: $('#searchHint'), searchClear: $('#searchClear'),
    sort: $('#sort'), grid: $('#viewGrid'), listView: $('#viewList'), stats: $('#stats'),
    theme: $('#themeBtn'), toast: $('#toast'), socials: $('#socials'), toTop: $('#toTop'),
    dlg: $('#dlg'), dlgIcon: $('#dlgIcon'), dlgTitle: $('#dlgTitle'), dlgMeta: $('#dlgMeta'),
    dlgPreview: $('#dlgPreview'), dlgDesc: $('#dlgDesc'), dlgAction: $('#dlgAction'), dlgShare: $('#dlgShare')
  };

  /* ---------- Page text from SITE ---------- */
  document.title = SITE.name + ' — Downloads';
  const brandHTML = esc(SITE.name).replace(/(\.[a-z0-9]+)$/i, '<span class="tld">$1</span>');
  $('#brandName').innerHTML = brandHTML;
  $('#footBrand').innerHTML = brandHTML;
  $('#footName').textContent = SITE.name;
  $('#heroTitle').textContent = SITE.tagline;
  $('#heroLead').textContent = SITE.description;
  $('#footTag').textContent = SITE.tagline;
  $('#year').textContent = new Date().getFullYear();
  if (SITE.email) {
    $('#contactBtn').href = 'mailto:' + SITE.email;
  } else {
    $('#contact').hidden = true;
    $('#navContact').hidden = true;
  }

  /* ---------- Social + app icons ---------- */
  el.socials.innerHTML = SOCIALS.map(s => {
    const href = withProtocol(LINKS[s.key]);
    return href
      ? `<li><a class="soc" data-net="${s.key}" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">${s.icon}</a></li>`
      : `<li><span class="soc is-off" data-net="${s.key}" role="img" aria-label="${s.label} (link not set)" title="${s.label} — link not set yet">${s.icon}</span></li>`;
  }).join('');

  /* ---------- Stats ---------- */
  const everything = ITEMS.concat(APPS_ALL);
  const totalBytes = everything.reduce((sum, f) => sum + f.bytes, 0);
  const lastDate = everything.reduce((latest, f) => f.date && (!latest || f.date > latest) ? f.date : latest, null);
  el.stats.innerHTML =
    (ITEMS.length ? `<li><b>${ITEMS.length}</b> ${ITEMS.length === 1 ? 'file' : 'files'}</li>` : '') +
    (APPS_ALL.length ? `<li><b>${APPS_ALL.length}</b> ${APPS_ALL.length === 1 ? 'app' : 'apps'}</li>` : '') +
    (totalBytes ? `<li><b>${esc(formatSize(totalBytes))}</b> total</li>` : '') +
    (lastDate ? `<li>Updated <b>${esc(formatDate(lastDate))}</b></li>` : '') +
    (!everything.length ? '<li>Nothing here yet</li>' : '');

  /* ---------- Helpers ---------- */
  const query = () => state.q.trim().toLowerCase();
  const matches = (f, q) => (f.name + ' ' + (f.description || '') + ' ' + f.ext + ' ' + f.type).toLowerCase().includes(q);

  // Search ke shabd ko <mark> mein dikhate hain (text ko safe rakh kar).
  function highlight(text) {
    const needle = query();
    if (needle.length < 2) return esc(text);
    const lower = String(text).toLowerCase();
    let out = '', i = 0, at;
    while ((at = lower.indexOf(needle, i)) !== -1) {
      out += esc(text.slice(i, at)) + '<mark>' + esc(text.slice(at, at + needle.length)) + '</mark>';
      i = at + needle.length;
    }
    return out + esc(text.slice(i));
  }
  function metaText(f) {
    return [f.ext.toUpperCase(), f.size || formatSize(f.bytes), formatDate(f.date)].filter(Boolean).join(' · ');
  }
  function actionHTML(f, label) {
    return f.external
      ? `<a class="btn primary" href="${esc(f.href)}" target="_blank" rel="noopener" data-name="${esc(f.name)}">${ICON.external}Open link</a>`
      : `<a class="btn primary" href="${esc(f.href)}" download data-name="${esc(f.name)}">${ICON.download}${label}</a>`;
  }

  /* ---------- Apps ---------- */
  function appHTML(a, i) {
    const color = /^#[0-9a-f]{3,8}$/i.test(a.color || '') ? ` style="--c:${esc(a.color)};--i:${i}"` : ` style="--i:${i}"`;
    const icon = a.icon
      ? `<img class="app-icon" src="${esc(a.icon)}" alt="" width="60" height="60">`
      : `<span class="app-icon" aria-hidden="true"${color}>${esc(String(a.name).trim().charAt(0).toUpperCase())}</span>`;
    return `<li class="app">
      ${icon}
      <div class="app-main">
        <div class="app-title-row">
          <h3 class="app-title">${highlight(a.name)}</h3>
          ${a.version ? `<span class="ver">v${esc(a.version)}</span>` : ''}
          ${a.isNew ? '<span class="badge">New</span>' : ''}
        </div>
        ${a.description ? `<p class="app-desc">${highlight(a.description)}</p>` : ''}
        <p class="card-meta">${esc(metaText(a))}</p>
      </div>
      <div class="app-actions">
        ${actionHTML(a, 'Download APK')}
        <button class="icon-btn" type="button" data-info data-kind="app" data-id="${a.id}" aria-label="Details for ${esc(a.name)}">${ICON.info}</button>
      </div>
    </li>`;
  }
  function renderApps() {
    const q = query();
    const list = APPS_ALL.filter(a => !q || matches(a, q));
    const show = APPS_ALL.length > 0 && list.length > 0;
    el.appsSection.hidden = !show;
    el.navApps.hidden = APPS_ALL.length === 0;
    el.apps.className = 'apps' + (list.length === 1 ? ' single' : '') + (intro ? ' intro' : '');
    el.apps.innerHTML = list.map(appHTML).join('');
  }

  /* ---------- Files ---------- */
  function visibleItems() {
    const q = query();
    const cmp = SORTS[state.sort] || SORTS.newest;
    return ITEMS
      .filter(f => state.type === 'all' || (state.type === 'saved' ? saved.has(f.href) : f.type === state.type))
      .filter(f => !q || matches(f, q))
      .sort((a, b) => (b.featured - a.featured) || cmp(a, b));
  }

  function cardHTML(f, i) {
    const isSaved = saved.has(f.href);
    return `<li class="card" style="--i:${i}">
      <span class="tile type-${f.type}" aria-hidden="true">${ICON[f.type] || ICON.other}</span>
      <div class="card-main">
        <div class="card-title-row">
          <h3 class="card-title">${highlight(f.name)}</h3>
          ${f.featured ? '<span class="badge star">Featured</span>' : ''}
          ${f.isNew ? '<span class="badge">New</span>' : ''}
          <button class="save-btn" type="button" data-save="${esc(f.href)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove from saved:' : 'Save:'} ${esc(f.name)}">${ICON.heart}</button>
        </div>
        ${f.description ? `<p class="card-desc">${highlight(f.description)}</p>` : ''}
        <p class="card-meta">${esc(metaText(f))}</p>
      </div>
      <div class="card-actions">
        ${actionHTML(f, 'Download')}
        <button class="icon-btn" type="button" data-info data-kind="file" data-id="${f.id}" aria-label="Details for ${esc(f.name)}">${ICON.info}</button>
      </div>
    </li>`;
  }

  function renderChips() {
    const counts = {};
    ITEMS.forEach(f => { counts[f.type] = (counts[f.type] || 0) + 1; });
    const types = ['all', ...TYPE_ORDER.filter(t => counts[t])];
    const chips = types.map(t => {
      const n = t === 'all' ? ITEMS.length : counts[t];
      return `<button type="button" class="chip" data-type="${t}" aria-pressed="${t === state.type}">${TYPE_LABEL[t]}<span class="n">${n}</span></button>`;
    }).join('');
    const savedChip = `<span class="sep" aria-hidden="true"></span><button type="button" class="chip chip-saved" data-type="saved" aria-pressed="${state.type === 'saved'}">${ICON.heart}Saved<span class="n">${savedCount()}</span></button>`;
    el.chips.innerHTML = chips + savedChip;
  }

  function render() {
    const items = visibleItems();
    const libraryEmpty = ITEMS.length === 0;

    el.toolbar.hidden = libraryEmpty;
    el.list.className = 'files ' + state.view + (intro ? ' intro' : '');
    el.list.innerHTML = items.map(cardHTML).join('');
    el.empty.hidden = items.length > 0;

    if (libraryEmpty) {
      el.emptyTitle.textContent = 'No files yet';
      el.emptyText.textContent = 'New files will show up here soon.';
      $('#resetBtn').hidden = true;
      el.count.textContent = '';
    } else if (state.type === 'saved' && savedCount() === 0) {
      el.emptyTitle.textContent = 'Nothing saved yet';
      el.emptyText.textContent = 'Tap the heart on a file to keep it here.';
      $('#resetBtn').hidden = false;
      $('#resetBtn').textContent = 'Show all files';
      el.count.textContent = '0 saved';
    } else {
      el.emptyTitle.textContent = 'No matches';
      el.emptyText.textContent = 'Try a different search or filter.';
      $('#resetBtn').hidden = false;
      $('#resetBtn').textContent = 'Reset filters';
      el.count.textContent = items.length !== ITEMS.length
        ? `Showing ${items.length} of ${ITEMS.length} files`
        : `${ITEMS.length} ${ITEMS.length === 1 ? 'file' : 'files'}`;
    }

    el.grid.setAttribute('aria-pressed', state.view === 'grid');
    el.listView.setAttribute('aria-pressed', state.view === 'list');
    el.searchHint.hidden = state.q !== '';
    el.searchClear.hidden = state.q === '';
  }

  /* ---------- Controls ---------- */
  function setQuery(value) {
    state.q = value;
    renderApps();
    render();
  }
  el.search.addEventListener('input', () => setQuery(el.search.value));
  el.searchClear.addEventListener('click', () => {
    el.search.value = '';
    setQuery('');
    el.search.focus();
  });
  el.chips.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.type = chip.dataset.type;
    renderChips();
    render();
  });
  el.sort.addEventListener('change', () => { state.sort = el.sort.value; render(); });
  el.grid.addEventListener('click', () => { state.view = 'grid'; store.set('dl-view', 'grid'); render(); });
  el.listView.addEventListener('click', () => { state.view = 'list'; store.set('dl-view', 'list'); render(); });
  $('#resetBtn').addEventListener('click', () => {
    state.type = 'all';
    el.search.value = '';
    renderChips();
    setQuery('');
  });

  function handleListClick(e) {
    const saveBtn = e.target.closest('[data-save]');
    if (saveBtn) {
      const href = saveBtn.dataset.save;
      const had = saved.has(href);
      if (had) saved.delete(href); else saved.add(href);
      store.set('dl-saved', JSON.stringify([...saved]));
      renderChips();
      render();
      toast(had ? 'Removed from saved' : 'Saved');
      const again = [...el.list.querySelectorAll('[data-save]')].find(b => b.dataset.save === href);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const info = e.target.closest('[data-info]');
    if (info) openDetails(info.dataset.kind, Number(info.dataset.id));
  }
  el.list.addEventListener('click', handleListClick);
  el.apps.addEventListener('click', handleListClick);

  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      el.search.focus();
      el.search.select();
    }
  });

  // Download ya link khulte hi chhota feedback
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-name]');
    if (!a) return;
    toast(a.target === '_blank' ? 'Opening link…' : 'Download started · ' + a.dataset.name);
  });

  // Back to top
  window.addEventListener('scroll', () => { el.toTop.hidden = window.scrollY < 500; }, { passive: true });
  el.toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    el.theme.innerHTML = dark ? ICON.sun : ICON.moon;
    el.theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  el.theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('dl-theme', next);
    applyTheme(next);
  });
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  /* ---------- Toast + copy + share ---------- */
  let toastTimer;
  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2000);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }
  async function share(f) {
    const url = new URL(f.href, location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: f.name, text: f.description || SITE.name, url });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;   // user ne cancel kiya
      }
    }
    toast(await copyText(url) ? 'Link copied' : 'Copy failed');
  }

  /* ---------- Details dialog ---------- */
  let current = null;
  function openDetails(kind, id) {
    const f = (kind === 'app' ? APPS_ALL : ITEMS)[id];
    if (!f) return;
    current = f;
    el.dlgIcon.className = 'tile type-' + f.type;
    el.dlgIcon.innerHTML = ICON[f.type] || ICON.other;
    el.dlgTitle.textContent = f.name;
    el.dlgMeta.textContent = [f.version ? 'v' + f.version : '', metaText(f)].filter(Boolean).join(' · ');
    el.dlgDesc.textContent = f.description || '';
    el.dlgDesc.hidden = !f.description;

    let preview = '';
    if (!f.external) {
      if (f.type === 'video') preview = `<video controls preload="metadata" playsinline src="${esc(f.href)}"></video>`;
      else if (f.type === 'audio') preview = `<audio controls preload="metadata" src="${esc(f.href)}"></audio>`;
      else if (f.type === 'image') preview = `<img src="${esc(f.href)}" alt="${esc(f.name)}">`;
    }
    el.dlgPreview.innerHTML = preview;

    el.dlgAction.href = f.href;
    el.dlgAction.innerHTML = f.external ? ICON.external + 'Open link' : ICON.download + (f.kind === 'app' ? 'Download APK' : 'Download');
    el.dlgAction.dataset.name = f.name;
    if (f.external) {
      el.dlgAction.target = '_blank';
      el.dlgAction.rel = 'noopener';
      el.dlgAction.removeAttribute('download');
    } else {
      el.dlgAction.setAttribute('download', '');
      el.dlgAction.removeAttribute('target');
      el.dlgAction.removeAttribute('rel');
    }

    if (typeof el.dlg.showModal === 'function') el.dlg.showModal();
    else el.dlg.setAttribute('open', '');
  }
  function closeDetails() {
    el.dlgPreview.innerHTML = '';   // video/audio band ho jaye
    if (typeof el.dlg.close === 'function') el.dlg.close();
    else el.dlg.removeAttribute('open');
  }
  $('#dlgClose').addEventListener('click', closeDetails);
  el.dlg.addEventListener('close', () => { el.dlgPreview.innerHTML = ''; });
  el.dlg.addEventListener('click', e => {
    if (e.target !== el.dlg) return;
    const r = el.dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDetails();
  });
  el.dlgShare.addEventListener('click', () => { if (current) share(current); });

  /* ---------- Start ---------- */
  let intro = true;   // pehli render par hi cards ka entrance animation
  renderChips();
  renderApps();
  render();
  setTimeout(() => {
    intro = false;
    el.apps.classList.remove('intro');
    el.list.classList.remove('intro');
  }, 1400);
})();

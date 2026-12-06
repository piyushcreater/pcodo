/* ==========================================================================
 *  pcodo.in — Frontend Application (Vanilla JS, Zero Dependencies)
 * ==========================================================================
 *  SETUP:
 *  1. Google Sheet → Extensions → Apps Script mein Code.gs paste karke
 *     "Deploy → Web app (Anyone)" karein.
 *  2. Mili hui /exec URL ko neeche CONFIG.apiUrl mein paste karein.
 *  (URL khali ho ya network fail ho, to website automatic Demo Mode mein chalti hai.)
 * ========================================================================== */

'use strict';

const CONFIG = {
  // 👇 Yahan apni Google Apps Script Web App URL (/exec) paste karein:
  apiUrl: 'https://script.google.com/macros/s/AKfycbxbLtfGkPSfaV4nPJlcuy44tsbCy4VevdR3LEejPRi0esrtR4k5mfLdbIgpSAi92qlo/exec',

  spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1-vr8iWpa9dXSvU5_kmDB12U5LxnQSFOW1SUrif3hNvQ/edit',
  fallbackJsonUrl: 'data/demo-data.json',
  requestTimeoutMs: 12000,
  defaultItemsPerPage: 12,
  relatedBatchSize: 8,
  spotlightIntervalMs: 6000,
  storageKeys: {
    theme: 'pcodo_theme_v1',
    saved: 'pcodo_saved_v1',
    announcement: 'pcodo_announcement_dismissed_v1'
  }
};

/* --------------------------------------------------------------------------
 *  INLINE SVG ICONS (koi external icon library nahi chahiye)
 * -------------------------------------------------------------------------- */
const ICONS = {
  download: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  bookmarkFilled: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  share: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98m-.01-10.98-6.82 3.98"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  info: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>',
  external: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  windows: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 5.5 10.5 4.4v7.1H3V5.5zm0 13 7.5 1.1v-7H3v5.9zm8.3 1.2L21 21v-8.4h-9.7v7.1zm0-15.4v7.2H21V3l-9.7 1.3z"/></svg>',
  macos: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.4 12.7c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.9-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3.1 2.4 1.2-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.7-3.9zM14 5.6c.7-.8 1.1-1.9 1-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>',
  android: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7.2 16.8h9.6V10H7.2v6.8zM5 10.5c-.8 0-1.5.7-1.5 1.5v4c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-4c0-.8-.7-1.5-1.5-1.5zm14 0c-.8 0-1.5.7-1.5 1.5v4c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-4c0-.8-.7-1.5-1.5-1.5zM8.8 17.5v2.2c0 .8.6 1.3 1.3 1.3s1.2-.5 1.2-1.3v-2.2h1.4v2.2c0 .8.6 1.3 1.3 1.3s1.2-.5 1.2-1.3v-2.2H8.8zm7.9-9H7.3c.2-1.6 1.2-3 2.6-3.6l-.8-1.5c-.1-.2 0-.4.2-.5.2-.1.4 0 .5.2l.8 1.5c.5-.2 1-.3 1.4-.3s1 .1 1.4.3l.8-1.5c.1-.2.3-.3.5-.2.2.1.3.3.2.5l-.8 1.5c1.4.7 2.4 2 2.6 3.6zm-6.9-2.3c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5zm4.4 0c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5z"/></svg>',
  ios: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  linux: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a5 5 0 0 0-5 5v5c-2 1-3 4-3 6 0 2 3 3 8 3s8-1 8-3c0-2-1-5-3-6V7a5 5 0 0 0-5-5z"/><path d="M10 8h.01M14 8h.01"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.71.97.99-3.62-.24-.37a9.77 9.77 0 0 1-1.5-5.21c0-5.4 4.4-9.8 9.82-9.8a9.75 9.75 0 0 1 6.94 2.88 9.75 9.75 0 0 1 2.87 6.94c0 5.41-4.4 9.79-9.81 9.79zM20.5 3.49A11.8 11.8 0 0 0 12.04 0C5.46 0 .1 5.35.1 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.35 11.94-11.93 0-3.19-1.24-6.19-3.49-8.42z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0zm5.89 8.18-1.97 9.3c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.4c-.16.16-.3.3-.6.3l.21-3.05 5.56-5.02c.24-.21-.05-.33-.37-.12l-6.87 4.33-2.96-.93c-.64-.2-.66-.64.14-.95l11.57-4.46c.54-.2 1.01.12.83.9z"/></svg>'
};

const PLATFORM_LABELS = {
  windows: 'Windows',
  macos: 'macOS',
  android: 'Android',
  ios: 'iOS',
  linux: 'Linux'
};

/* --------------------------------------------------------------------------
 *  UTILITIES & SECURITY HELPERS
 * -------------------------------------------------------------------------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Sirf safe URLs allow karta hai (javascript:, vbscript: blocked) */
function safeUrl(value, { allowMailto = false } = {}) {
  const url = String(value || '').trim();
  if (!url) return '';
  if (/^(https?:\/\/)/i.test(url)) return url;
  if (allowMailto && /^(mailto:|tel:)/i.test(url)) return url;
  if (/^(assets\/|\.\/|\/(?!\/)|#)/i.test(url)) return url;
  if (/^data:image\/(png|jpe?g|webp|gif|svg\+xml);/i.test(url)) return url;
  return '';
}

function extractDriveId(url) {
  const text = String(url || '');
  if (!/drive\.google\.com|docs\.google\.com/.test(text)) return '';
  const match =
    text.match(/\/file\/d\/([a-zA-Z0-9_-]{15,})/) ||
    text.match(/\/d\/([a-zA-Z0-9_-]{15,})/) ||
    text.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  return match ? match[1] : '';
}

function toImageUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  const driveId = extractDriveId(raw);
  if (driveId) return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`;
  return safeUrl(raw);
}

function toDownloadUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  const driveId = extractDriveId(raw);
  if (driveId) return `https://drive.google.com/uc?export=download&id=${driveId}`;
  return safeUrl(raw);
}

function getYouTubeId(url) {
  const text = String(url || '');
  const match =
    text.match(/[?&]v=([a-zA-Z0-9_-]{11})/) ||
    text.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/) ||
    text.match(/youtube\.com\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
}

/** Broken image par clean inline SVG placeholder dikhata hai */
function placeholderImage(title, isApp = false) {
  const letter = (String(title || 'P').trim().charAt(0) || 'P').toUpperCase();
  const label = isApp ? 'APP' : 'PCODO.IN';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs>` +
    `<rect width="400" height="600" fill="url(#g)"/>` +
    `<circle cx="200" cy="265" r="64" fill="none" stroke="#6366f1" stroke-width="3" opacity=".5"/>` +
    `<text x="200" y="288" text-anchor="middle" font-family="Arial,sans-serif" font-size="64" font-weight="800" fill="#a5b4fc">${letter}</text>` +
    `<text x="200" y="540" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="4" fill="#64748b">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImgFallback(img, title, isApp) {
  img.addEventListener('error', function onErr() {
    img.removeEventListener('error', onErr);
    img.src = placeholderImage(title, isApp);
  }, { once: true });
}

function hydrateImages(root = document) {
  $$('img[data-fallback]', root).forEach((img) => {
    if (img.dataset.hydrated) return;
    img.dataset.hydrated = '1';
    attachImgFallback(img, img.dataset.fallback, img.dataset.isApp === '1');
  });
}

function hexToRgb(hex) {
  const clean = String(hex || '').trim().replace(/^#/, '');
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(clean)) return null;
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16)
  };
}

function detectOS() {
  const ua = navigator.userAgent || '';
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  if (/mac/i.test(platform) || /mac os x/i.test(ua)) return 'macos';
  if (/linux/i.test(platform) && !/android/i.test(ua)) return 'linux';
  return 'windows';
}

function normalizePlatform(value) {
  const v = String(value || '').toLowerCase();
  if (/windows|exe|msi/.test(v)) return 'windows';
  if (/mac|dmg|osx/.test(v)) return 'macos';
  if (/ios|iphone|ipad|ipa/.test(v)) return 'ios';
  if (/android|apk/.test(v)) return 'android';
  if (/linux|deb/.test(v)) return 'linux';
  return v.split(' ')[0] || 'other';
}

function categoryToPlatform(categoryId) {
  return categoryId === 'mac' ? 'macos' : categoryId;
}

function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function loadJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
}

/* --------------------------------------------------------------------------
 *  APPLICATION STATE
 * -------------------------------------------------------------------------- */
const state = {
  settings: {},
  categories: [],
  items: [],
  itemMap: new Map(),
  stats: { total: 0, movies: 0, apps: 0, downloads: 0 },
  source: 'demo',
  os: detectOS(),
  saved: new Set(loadJsonStorage(CONFIG.storageKeys.saved, [])),
  route: { name: 'home', type: 'all', category: 'all', query: '', mode: 'all', itemId: '' },
  sort: 'latest',
  filtered: [],
  visibleCount: CONFIG.defaultItemsPerPage,
  typewriterTimeout: null,
  spotlight: { index: 0, timer: null, items: [] },
  detail: { item: null, relatedPool: [], relatedVisible: 0, selectedDownload: 0 },
  search: { selectedIndex: -1, results: [] },
  downloadTimer: null,
  gridObserver: null,
  detailObserver: null,
  revealObserver: null
};

/* --------------------------------------------------------------------------
 *  BOOT & DATA LOADING
 * -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', init);

async function init() {
  applyInitialTheme();
  bindGlobalEvents();
  setupRevealObserver();

  const data = await loadCatalog();
  if (data) {
    hydrateState(data);
  } else {
    showFatalError();
    return;
  }

  applySettings();
  renderNavigation();
  renderQuickTiles();
  renderTrending();
  setupInfiniteObservers();
  startTypewriter();

  $('#bootLoader').hidden = true;
  handleRoute(true);
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONFIG.requestTimeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      redirect: 'follow'
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    return JSON.parse(text);
  } finally {
    clearTimeout(timer);
  }
}

async function loadCatalog() {
  const params = new URLSearchParams(window.location.search);
  const overrideApi = params.get('api'); // ?api=https://script.google.com/.../exec se bina code badle test karein
  const forceDemo = params.get('demo') === '1';
  const apiUrl = (overrideApi || CONFIG.apiUrl || '').trim();
  const hasValidApi = /^https?:\/\//i.test(apiUrl) && !/PASTE_YOUR/i.test(apiUrl);

  if (!forceDemo && hasValidApi) {
    try {
      const sep = apiUrl.includes('?') ? '&' : '?';
      const live = await fetchJsonWithTimeout(`${apiUrl}${sep}action=all`);
      if (live && live.ok && Array.isArray(live.items)) {
        live.source = 'google-sheet';
        return live;
      }
      console.warn('pcodo API returned invalid payload, using demo fallback.', live);
    } catch (err) {
      console.warn('pcodo live API unreachable, falling back to demo data:', err);
    }
  }

  // Fallback 1: script tag (file:// double-click par bhi kaam karta hai)
  if (window.__PCODO_DEMO_DATA__ && Array.isArray(window.__PCODO_DEMO_DATA__.items)) {
    return window.__PCODO_DEMO_DATA__;
  }

  // Fallback 2: local JSON fetch
  try {
    return await fetchJsonWithTimeout(CONFIG.fallbackJsonUrl);
  } catch (err) {
    console.error('Demo data load failed:', err);
    return null;
  }
}

function hydrateState(data) {
  state.source = data.source === 'google-sheet' ? 'live' : 'demo';
  state.settings = data.settings && typeof data.settings === 'object' ? data.settings : {};

  state.categories = (Array.isArray(data.categories) ? data.categories : [])
    .filter((c) => c && c.id && c.enabled !== false)
    .map((c) => ({
      id: String(c.id),
      name: String(c.name || c.id),
      type: c.type === 'app' ? 'app' : 'movie',
      icon: String(c.icon || (c.type === 'app' ? '📦' : '🎬')),
      sortOrder: Number(c.sortOrder ?? 99)
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  state.items = (Array.isArray(data.items) ? data.items : [])
    .filter((i) => i && i.id && i.title)
    .map(normalizeItem);

  state.itemMap = new Map(state.items.map((i) => [i.id, i]));
  state.stats = {
    total: state.items.length,
    movies: state.items.filter((i) => i.type === 'movie').length,
    apps: state.items.filter((i) => i.type === 'app').length,
    downloads: state.items.reduce((sum, i) => sum + i.downloads.length, 0)
  };
}

function normalizeItem(raw) {
  const type = raw.type === 'app' ? 'app' : 'movie';
  const downloads = (Array.isArray(raw.downloads) ? raw.downloads : [])
    .map((d) => ({
      label: String(d.label || d.qualityOrPlatform || 'Download'),
      qualityOrPlatform: String(d.qualityOrPlatform || 'Default'),
      fileSize: String(d.fileSize || ''),
      format: String(d.format || '').toUpperCase(),
      url: toDownloadUrl(d.url),
      mirrorUrl: toDownloadUrl(d.mirrorUrl)
    }))
    .filter((d) => d.url);

  const platforms = Array.isArray(raw.platforms) && raw.platforms.length
    ? raw.platforms.map(normalizePlatform)
    : [...new Set(downloads.map((d) => normalizePlatform(d.qualityOrPlatform)))];

  const poster = toImageUrl(raw.poster);
  const backdrop = toImageUrl(raw.backdrop) || poster;

  return {
    id: String(raw.id),
    title: String(raw.title),
    type,
    category: String(raw.category || ''),
    categoryName: String(raw.categoryName || raw.category || ''),
    categoryIcon: String(raw.categoryIcon || ''),
    poster,
    backdrop,
    shortDescription: String(raw.shortDescription || ''),
    description: String(raw.description || raw.shortDescription || ''),
    year: raw.year || '',
    rating: Number(raw.rating) || 0,
    language: String(raw.language || ''),
    durationOrSize: String(raw.durationOrSize || ''),
    genre: Array.isArray(raw.genre) ? raw.genre.map(String) : String(raw.genre || '').split(',').map((s) => s.trim()).filter(Boolean),
    version: String(raw.version || ''),
    creator: String(raw.creator || ''),
    trailerUrl: safeUrl(raw.trailerUrl),
    trending: Boolean(raw.trending),
    featured: Boolean(raw.featured),
    createdAt: String(raw.createdAt || ''),
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
    platforms: type === 'app' ? platforms : [],
    topBadge: String(raw.topBadge || (downloads[0] ? downloads[0].qualityOrPlatform : (type === 'movie' ? 'HD' : 'Free'))),
    downloads
  };
}

function showFatalError() {
  $('#bootLoader').innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">⚠️</div>
      <h3>Data load nahi ho paya</h3>
      <p>Internet connection ya <code>data/demo-data.js</code> file check karke page refresh karein.</p>
      <button class="btn btn-primary" onclick="location.reload()">Retry</button>
    </div>`;
}

/* --------------------------------------------------------------------------
 *  SETTINGS → DYNAMIC UI (Brand, Colors, Socials, About, Footer)
 * -------------------------------------------------------------------------- */
function applyInitialTheme() {
  const saved = loadJsonStorage(CONFIG.storageKeys.theme, null);
  if (saved === 'dark' || saved === 'light') {
    document.documentElement.setAttribute('data-theme', saved);
  }
}

function applyBrandColors(settings) {
  const primary = hexToRgb(settings.theme_primary) || hexToRgb('#6366f1');
  const accent = hexToRgb(settings.theme_accent) || hexToRgb('#22d3ee');
  const root = document.documentElement;

  const toHex = ({ r, g, b }) => '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
  root.style.setProperty('--primary', toHex(primary));
  root.style.setProperty('--accent', toHex(accent));
  root.style.setProperty('--primary-rgb', `${primary.r}, ${primary.g}, ${primary.b}`);
  root.style.setProperty('--accent-rgb', `${accent.r}, ${accent.g}, ${accent.b}`);
}

function applySettings() {
  const s = state.settings;
  applyBrandColors(s);

  // Theme default from Sheet if user hasn't picked manually
  if (!loadJsonStorage(CONFIG.storageKeys.theme, null) && (s.default_theme === 'light' || s.default_theme === 'dark')) {
    document.documentElement.setAttribute('data-theme', s.default_theme);
  }

  // Brand name split: "pcodo.in" → "pcodo" + ".in"
  const siteName = (s.site_name || 'pcodo.in').trim();
  const dotIndex = siteName.indexOf('.');
  const brandHtml = dotIndex > 0
    ? `${escapeHtml(siteName.slice(0, dotIndex))}<span class="brand-dot">${escapeHtml(siteName.slice(dotIndex))}</span>`
    : escapeHtml(siteName);

  $$('[data-site-name]').forEach((el) => { el.innerHTML = brandHtml; });
  $$('[data-site-name-plain]').forEach((el) => { el.textContent = siteName; });
  $$('[data-site-tagline]').forEach((el) => { el.textContent = s.site_tagline || 'Apps & Entertainment'; });

  document.title = `${siteName} — Movies, Web Series & Multi-Platform Apps`;
  if (s.seo_description) $('#metaDescription').setAttribute('content', s.seo_description);

  // Hero
  $('#heroBadge').textContent = s.hero_badge || 'Fast • Clean • Direct Downloads';
  $('#heroTitlePrefix').textContent = s.hero_title_prefix || 'Discover & Download';
  animateCounter($('#statMovies'), state.stats.movies);
  animateCounter($('#statApps'), state.stats.apps);

  // Announcement bar
  const annEnabled = String(s.announcement_enabled ?? 'TRUE').toUpperCase() !== 'FALSE';
  const annText = (s.announcement_text || '').trim();
  const dismissedText = loadJsonStorage(CONFIG.storageKeys.announcement, '');
  if (annEnabled && annText && dismissedText !== annText) {
    const link = $('#announcementLink');
    link.textContent = annText;
    const safeAnnUrl = safeUrl(s.announcement_link);
    link.href = safeAnnUrl || '#/';
    if (safeAnnUrl && /^https?:/i.test(safeAnnUrl)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    $('#announcementBar').hidden = false;
  }

  // About section
  $('#aboutTitle').textContent = s.about_title || `About ${siteName}`;
  $('#aboutSubtitle').textContent = s.about_subtitle || '';
  $('#aboutDescription').textContent = s.about_description || '';
  const aboutImg = $('#aboutImage');
  const aboutSrc = toImageUrl(s.about_image);
  if (aboutSrc) aboutImg.src = aboutSrc;

  const featureIcons = ['💻', '🎞️', '⚡'];
  const features = [1, 2, 3]
    .map((n, idx) => ({
      icon: featureIcons[idx],
      title: s[`feature_${n}_title`] || '',
      text: s[`feature_${n}_text`] || ''
    }))
    .filter((f) => f.title || f.text);

  $('#aboutFeatures').innerHTML = features.map((f) => `
    <div class="feature-mini">
      <div class="feature-mini-icon">${f.icon}</div>
      <h4>${escapeHtml(f.title)}</h4>
      <p>${escapeHtml(f.text)}</p>
    </div>`).join('');

  // Social icons (About + Footer)
  const socialsHtml = buildSocialLinks(s);
  $('#aboutSocials').innerHTML = socialsHtml;
  $('#footerSocials').innerHTML = socialsHtml;

  // Footer
  $('#footerAbout').textContent = s.footer_about || `${siteName} — Apps & entertainment hub.`;
  $('#footerDisclaimer').textContent = s.footer_disclaimer || '';
  const year = new Date().getFullYear();
  $('#footerCopyright').textContent = (s.footer_copyright || `© ${year} ${siteName} • All rights reserved.`)
    .replace(/\{year\}/g, String(year))
    .replace(/202[0-9]/, String(year));

  const email = (s.contact_email || 'support@pcodo.in').trim();
  const emailLink = $('#footerEmailLink');
  emailLink.textContent = email;
  emailLink.href = `mailto:${encodeURIComponent(email).replace(/%40/g, '@')}`;

  const waLink = normalizeWhatsapp(s.social_whatsapp);
  const footerWa = $('#footerWhatsappLink');
  if (waLink) {
    footerWa.href = waLink;
    footerWa.hidden = false;
  } else {
    footerWa.hidden = true;
  }

  // Data source badge
  const badge = $('#dataSourceBadge');
  if (state.source === 'live') {
    badge.classList.remove('is-demo');
    badge.innerHTML = '<span class="pulse-dot"></span> Live • Google Sheet Connected';
  } else {
    badge.classList.add('is-demo');
    badge.innerHTML = '<span class="pulse-dot"></span> Demo Mode • Connect Apps Script URL';
    badge.title = 'script.js mein CONFIG.apiUrl set karte hi yahan Live dikhega';
  }

  updateSavedCount();
}

function normalizeWhatsapp(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return safeUrl(raw);
  const digits = raw.replace(/[^0-9]/g, '');
  return digits.length >= 10 ? `https://wa.me/${digits}` : '';
}

function buildSocialLinks(s) {
  const email = String(s.contact_email || '').trim();
  const links = [
    email && { key: 'email', label: `Email: ${email}`, url: `mailto:${email}`, icon: ICONS.mail },
    s.social_youtube && { key: 'youtube', label: 'YouTube', url: safeUrl(s.social_youtube), icon: ICONS.youtube },
    s.social_instagram && { key: 'instagram', label: 'Instagram', url: safeUrl(s.social_instagram), icon: ICONS.instagram },
    s.social_facebook && { key: 'facebook', label: 'Facebook', url: safeUrl(s.social_facebook), icon: ICONS.facebook },
    s.social_whatsapp && { key: 'whatsapp', label: 'WhatsApp', url: normalizeWhatsapp(s.social_whatsapp), icon: ICONS.whatsapp },
    s.social_telegram && { key: 'telegram', label: 'Telegram', url: safeUrl(s.social_telegram), icon: ICONS.telegram }
  ].filter((item) => item && item.url);

  return links.map((item) => {
    const isMail = item.key === 'email';
    return `<a href="${escapeHtml(item.url)}" class="social-btn social-${item.key}" aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}" ${isMail ? '' : 'target="_blank" rel="noopener noreferrer"'}>${item.icon}</a>`;
  }).join('');
}

function animateCounter(el, target) {
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || target <= 0) {
    el.textContent = String(target);
    return;
  }
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(eased * target));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
 *  TYPEWRITER ANIMATION (Type → Pause → Delete → Next)
 * -------------------------------------------------------------------------- */
function startTypewriter() {
  clearTimeout(state.typewriterTimeout);
  const el = $('#typewriterText');
  const words = String(state.settings.typewriter_words || 'Hollywood Movies, Web Series, Android APKs, Windows & Mac Apps')
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean);

  if (!words.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    let idx = 0;
    el.textContent = words[0];
    const rotate = () => {
      idx = (idx + 1) % words.length;
      el.textContent = words[idx];
      state.typewriterTimeout = setTimeout(rotate, 3000);
    };
    state.typewriterTimeout = setTimeout(rotate, 3000);
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function step() {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 32 : 68;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1750; // poore word ko padhne ka time
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 380;
    }
    state.typewriterTimeout = setTimeout(step, delay);
  }

  step();
}

/* --------------------------------------------------------------------------
 *  NAVIGATION, QUICK TILES, TRENDING & SPOTLIGHT
 * -------------------------------------------------------------------------- */
function countForCategory(cat) {
  return state.items.filter((item) => matchesCategory(item, cat.id, cat.type)).length;
}

function matchesCategory(item, categoryId, catType) {
  if (!categoryId || categoryId === 'all') return true;
  if (catType === 'app') {
    if (item.type !== 'app') return false;
    const plat = categoryToPlatform(categoryId);
    return item.category === categoryId || item.platforms.includes(plat);
  }
  if (catType === 'movie') {
    return item.type === 'movie' && item.category === categoryId;
  }
  return item.category === categoryId;
}

function renderNavigation() {
  const movieCats = state.categories.filter((c) => c.type === 'movie');
  const appCats = state.categories.filter((c) => c.type === 'app');

  const dropdownHtml = (cats, base) => cats.map((cat) => `
    <a class="dropdown-item" href="#/${base}/${encodeURIComponent(cat.id)}">
      <span class="dropdown-item-left"><span>${escapeHtml(cat.icon)}</span> ${escapeHtml(cat.name)}</span>
      <span class="dropdown-count">${countForCategory(cat)}</span>
    </a>`).join('');

  $('#movieNavMenu').innerHTML = dropdownHtml(movieCats, 'movies');
  $('#appNavMenu').innerHTML = dropdownHtml(appCats, 'apps');

  const chipHtml = (cats, base) => cats.map((cat) =>
    `<a href="#/${base}/${encodeURIComponent(cat.id)}">${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</a>`
  ).join('');

  $('#mobileMovieLinks').innerHTML = chipHtml(movieCats, 'movies');
  $('#mobileAppLinks').innerHTML = chipHtml(appCats, 'apps');

  const footerLinkHtml = (cats, base) => cats.map((cat) =>
    `<a href="#/${base}/${encodeURIComponent(cat.id)}">${escapeHtml(cat.name)}</a>`
  ).join('');

  $('#footerMovieLinks').innerHTML = footerLinkHtml(movieCats, 'movies');
  $('#footerAppLinks').innerHTML = footerLinkHtml(appCats, 'apps');
}

function renderQuickTiles() {
  const tiles = [...state.categories].slice(0, 8);
  $('#quickGrid').innerHTML = tiles.map((cat) => {
    const base = cat.type === 'app' ? 'apps' : 'movies';
    const count = countForCategory(cat);
    return `
      <a href="#/${base}/${encodeURIComponent(cat.id)}" class="quick-tile">
        <span class="quick-tile-icon" aria-hidden="true">${escapeHtml(cat.icon)}</span>
        <span class="quick-tile-text">
          <span class="quick-tile-name">${escapeHtml(cat.name)}</span>
          <span class="quick-tile-count">${count} ${cat.type === 'app' ? 'apps' : 'titles'}</span>
        </span>
      </a>`;
  }).join('');
}

function renderSpotlight() {
  const container = $('#heroSpotlight');
  let featured = state.items.filter((i) => i.featured);
  if (!featured.length) featured = state.items.filter((i) => i.trending).slice(0, 4);
  state.spotlight.items = featured.slice(0, 5);
  state.spotlight.index = 0;

  if (!state.spotlight.items.length) {
    container.hidden = true;
    return;
  }

  const slides = state.spotlight.items.map((item, idx) => {
    const isApp = item.type === 'app';
    const metaLine = isApp
      ? `${item.version ? `v${escapeHtml(item.version)}` : ''} ${item.durationOrSize ? `• ${escapeHtml(item.durationOrSize)}` : ''}`
      : `${escapeHtml(item.year)} ${item.durationOrSize ? `• ${escapeHtml(item.durationOrSize)}` : ''} • ${escapeHtml(item.language)}`;

    return `
      <article class="spotlight-card ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-hidden="${idx === 0 ? 'false' : 'true'}">
        <img class="spotlight-bg" src="${escapeHtml(item.backdrop)}" alt="" loading="${idx === 0 ? 'eager' : 'lazy'}" data-fallback="${escapeHtml(item.title)}" data-is-app="${isApp ? 1 : 0}" />
        <div class="spotlight-overlay"></div>
        <div class="spotlight-inner">
          <img class="spotlight-poster ${isApp ? 'is-app' : ''}" src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)} poster" data-fallback="${escapeHtml(item.title)}" data-is-app="${isApp ? 1 : 0}" />
          <div class="spotlight-info">
            <span class="spotlight-kicker">✨ Featured ${isApp ? 'App' : 'Pick'} • ${escapeHtml(item.categoryName)}</span>
            <h2 class="spotlight-title">${escapeHtml(item.title)}</h2>
            <div class="spotlight-meta">
              ${item.rating ? `<span class="rating-pill">${ICONS.star} ${item.rating.toFixed(1)}</span>` : ''}
              <span class="quality-pill">${escapeHtml(item.topBadge)}</span>
              <span>${metaLine}</span>
            </div>
            <p class="spotlight-desc">${escapeHtml(item.shortDescription)}</p>
            <div class="spotlight-actions">
              <a href="#/item/${encodeURIComponent(item.id)}" class="btn btn-primary btn-sm">${ICONS.play} View &amp; Download</a>
              <button type="button" class="btn btn-glass btn-sm" data-action="bookmark" data-id="${escapeHtml(item.id)}">
                ${state.saved.has(item.id) ? ICONS.bookmarkFilled : ICONS.bookmark} ${state.saved.has(item.id) ? 'Saved' : 'My List'}
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }).join('');

  const dots = state.spotlight.items.length > 1
    ? `<div class="spotlight-dots" role="tablist" aria-label="Featured slides">${state.spotlight.items.map((_, idx) =>
        `<button type="button" class="spotlight-dot ${idx === 0 ? 'active' : ''}" data-slide-to="${idx}" aria-label="Slide ${idx + 1}"></button>`
      ).join('')}</div>`
    : '';

  container.innerHTML = slides + dots;
  hydrateImages(container);
  startSpotlightAutoPlay();
}

function setSpotlightSlide(index) {
  const total = state.spotlight.items.length;
  if (!total) return;
  state.spotlight.index = ((index % total) + total) % total;

  $$('.spotlight-card', $('#heroSpotlight')).forEach((card, idx) => {
    const active = idx === state.spotlight.index;
    card.classList.toggle('active', active);
    card.setAttribute('aria-hidden', String(!active));
  });
  $$('.spotlight-dot', $('#heroSpotlight')).forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.spotlight.index);
  });
}

function startSpotlightAutoPlay() {
  clearInterval(state.spotlight.timer);
  if (state.spotlight.items.length <= 1) return;
  state.spotlight.timer = setInterval(() => {
    if (!document.hidden && state.route.name === 'home') {
      setSpotlightSlide(state.spotlight.index + 1);
    }
  }, CONFIG.spotlightIntervalMs);
}

function renderTrending() {
  const trending = state.items
    .filter((i) => i.trending)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);

  const section = $('#trendingSection');
  if (!trending.length) {
    section.hidden = true;
    return;
  }

  $('#trendingTrack').innerHTML = trending.map((item, idx) => `
    <div class="trend-card">
      <span class="trend-rank" aria-hidden="true">${idx + 1}</span>
      ${item.type === 'movie' ? renderMovieCard(item, idx) : renderAppCard(item, idx)}
    </div>`).join('');

  hydrateImages($('#trendingTrack'));
  renderSpotlight();
}

/* --------------------------------------------------------------------------
 *  CARD TEMPLATES
 * -------------------------------------------------------------------------- */
function ratingBadge(rating) {
  if (!rating) return '';
  // Apps 5-point scale vs movies 10-point — display as-is
  return `<span class="rating-pill badge-glass">${ICONS.star} ${rating.toFixed(1)}</span>`;
}

function renderMovieCard(item, index = 0) {
  const saved = state.saved.has(item.id);
  const href = `#/item/${encodeURIComponent(item.id)}`;
  const genre = item.genre[0] || item.categoryName;
  const delay = Math.min((index % 12) * 40, 360);

  return `
    <article class="movie-card card-animate" style="--delay:${delay}ms">
      <div class="poster-wrap">
        <a href="${href}" aria-label="${escapeHtml(item.title)} — view details and download">
          <img class="poster-img" src="${escapeHtml(item.poster || placeholderImage(item.title))}" alt="${escapeHtml(item.title)} poster" loading="lazy" decoding="async" data-fallback="${escapeHtml(item.title)}" data-is-app="0" />
          <div class="poster-shine"></div>
          <div class="poster-badges">
            ${ratingBadge(item.rating)}
            <span class="quality-pill">${escapeHtml(item.topBadge)}</span>
          </div>
          <div class="poster-overlay">
            <span class="btn btn-primary btn-sm">${ICONS.download} View &amp; Download</span>
          </div>
        </a>
        <button type="button" class="bookmark-btn ${saved ? 'saved' : ''}" data-action="bookmark" data-id="${escapeHtml(item.id)}" aria-label="${saved ? 'Remove from' : 'Save to'} My List" aria-pressed="${saved}">
          ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
        </button>
      </div>
      <div class="card-body">
        <a href="${href}" class="card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</a>
        <div class="card-meta">
          <span>${escapeHtml(item.year)}</span>
          ${genre ? `<span class="meta-dot">•</span><span>${escapeHtml(genre)}</span>` : ''}
          ${item.durationOrSize ? `<span class="meta-dot">•</span><span>${escapeHtml(item.durationOrSize)}</span>` : ''}
        </div>
      </div>
    </article>`;
}

function getBestAppDownload(item) {
  if (!item.downloads.length) return null;
  return item.downloads.find((d) => normalizePlatform(d.qualityOrPlatform) === state.os) || item.downloads[0];
}

function renderAppCard(item, index = 0) {
  const saved = state.saved.has(item.id);
  const href = `#/item/${encodeURIComponent(item.id)}`;
  const best = getBestAppDownload(item);
  const delay = Math.min((index % 12) * 40, 360);

  const platformTags = item.platforms.slice(0, 4).map((p) => `
    <span class="platform-tag">${ICONS[p] || ''} ${escapeHtml(PLATFORM_LABELS[p] || p)}</span>
  `).join('');

  const dlTitle = best
    ? `Download ${item.title} for ${best.qualityOrPlatform}${best.format ? ` (${best.format})` : ''}${best.fileSize ? ` • ${best.fileSize}` : ''}`
    : '';

  return `
    <article class="app-card card-animate" style="--delay:${delay}ms">
      <div class="app-card-top">
        <a href="${href}" class="app-icon-box" aria-label="${escapeHtml(item.title)} details">
          <img src="${escapeHtml(item.poster || placeholderImage(item.title, true))}" alt="${escapeHtml(item.title)} icon" loading="lazy" decoding="async" data-fallback="${escapeHtml(item.title)}" data-is-app="1" />
        </a>
        <button type="button" class="bookmark-btn ${saved ? 'saved' : ''}" data-action="bookmark" data-id="${escapeHtml(item.id)}" aria-label="${saved ? 'Remove from' : 'Save to'} My List" aria-pressed="${saved}">
          ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
        </button>
      </div>
      <a href="${href}" class="card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</a>
      <div class="app-developer">${escapeHtml(item.creator || item.categoryName)}</div>
      <p class="app-short">${escapeHtml(item.shortDescription)}</p>
      <div class="app-platforms">${platformTags}</div>
      <div class="app-card-footer">
        <div class="app-rating-row">
          <span>${item.rating ? `⭐ ${item.rating.toFixed(1)}` : 'Free'}</span>
          <span>${escapeHtml(item.version ? `v${item.version}` : item.durationOrSize)}</span>
        </div>
        <div class="app-card-actions">
          ${best
            ? `<button type="button" class="btn btn-primary btn-sm" data-action="quick-download" data-id="${escapeHtml(item.id)}" data-index="${item.downloads.indexOf(best)}" title="${escapeHtml(dlTitle)}">${ICONS.download} Download</button>`
            : `<a href="${href}" class="btn btn-primary btn-sm">View App</a>`}
          <a href="${href}" class="btn btn-glass btn-sm" aria-label="${escapeHtml(item.title)} details">${ICONS.info}</a>
        </div>
      </div>
    </article>`;
}

function renderCard(item, index) {
  return item.type === 'app' ? renderAppCard(item, index) : renderMovieCard(item, index);
}

/* --------------------------------------------------------------------------
 *  LIBRARY FILTERING, SORTING & INFINITE SCROLL
 * -------------------------------------------------------------------------- */
function getItemsPerPage() {
  const n = parseInt(state.settings.items_per_page, 10);
  return Number.isFinite(n) && n >= 4 && n <= 60 ? n : CONFIG.defaultItemsPerPage;
}

function scoreSearch(item, query) {
  const q = query.toLowerCase();
  const title = item.title.toLowerCase();
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;

  const haystack = [
    item.categoryName, item.creator, item.language,
    item.genre.join(' '), item.tags.join(' '), item.shortDescription
  ].join(' ').toLowerCase();

  const terms = q.split(/\s+/).filter(Boolean);
  const matched = terms.filter((t) => haystack.includes(t)).length;
  return matched === terms.length ? 30 : (matched > 0 ? 10 * matched : 0);
}

function computeFilteredItems() {
  const { type, category, query, mode } = state.route;
  let list = state.items.slice();

  if (mode === 'trending') list = list.filter((i) => i.trending);
  if (mode === 'saved') list = list.filter((i) => state.saved.has(i.id));

  if (type === 'movie' || type === 'app') {
    list = list.filter((i) => i.type === type);
  }

  if (category && category !== 'all') {
    const catType = type === 'all' ? null : type;
    list = list.filter((i) => matchesCategory(i, category, catType || (i.type)));
  }

  if (query) {
    list = list
      .map((item) => ({ item, score: scoreSearch(item, query) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.item);
    // Search mein relevance priority rakhte hain (user ne sort badla ho to woh apply)
    if (state.sort === 'latest') return list;
  }

  list.sort((a, b) => {
    switch (state.sort) {
      case 'rating': return b.rating - a.rating;
      case 'year': return (Number(b.year) || 0) - (Number(a.year) || 0);
      case 'az': return a.title.localeCompare(b.title);
      case 'latest':
      default:
        return String(b.createdAt).localeCompare(String(a.createdAt)) || b.rating - a.rating;
    }
  });

  return list;
}

function renderCategoryPills() {
  const { type, category } = state.route;
  const relevantCats = state.categories.filter((c) => type === 'all' || c.type === type);
  const baseList = state.items.filter((i) => type === 'all' || i.type === type);

  const allCount = state.route.mode === 'saved'
    ? baseList.filter((i) => state.saved.has(i.id)).length
    : state.route.mode === 'trending'
      ? baseList.filter((i) => i.trending).length
      : baseList.length;

  const allLabel = type === 'movie' ? 'All Movies' : type === 'app' ? 'All Apps' : 'All Categories';
  let html = `
    <button type="button" class="category-pill ${category === 'all' ? 'active' : ''}" data-category="all">
      <span>✨ ${allLabel}</span>
      <span class="pill-count">${allCount}</span>
    </button>`;

  html += relevantCats.map((cat) => {
    const count = baseList.filter((item) => matchesCategory(item, cat.id, cat.type)).length;
    return `
      <button type="button" class="category-pill ${category === cat.id ? 'active' : ''}" data-category="${escapeHtml(cat.id)}">
        <span>${escapeHtml(cat.icon)} ${escapeHtml(cat.name)}</span>
        <span class="pill-count">${count}</span>
      </button>`;
  }).join('');

  $('#categoryPills').innerHTML = html;
}

function updateLibraryHeader() {
  const { type, category, mode, query } = state.route;
  let eyebrow = 'Full Library';
  let title = 'Explore Everything';

  if (mode === 'trending') {
    eyebrow = '🔥 Most Popular';
    title = 'Trending Now';
  } else if (mode === 'saved') {
    eyebrow = '🔖 Your Collection';
    title = 'My Saved List';
  } else if (query) {
    eyebrow = 'Search Results';
    title = `Results for "${query}"`;
  } else if (category !== 'all') {
    const cat = state.categories.find((c) => c.id === category);
    eyebrow = type === 'app' ? 'App Platform' : 'Movie Category';
    title = cat ? `${cat.icon} ${cat.name}` : category;
  } else if (type === 'movie') {
    eyebrow = 'Cinema & Series';
    title = 'Movies & Web Series';
  } else if (type === 'app') {
    eyebrow = 'Windows • macOS • Android • iOS';
    title = 'Apps & Software';
  }

  $('#libraryEyebrow').textContent = eyebrow;
  $('#libraryTitle').textContent = title;

  $$('.type-tab').forEach((tab) => {
    const active = tab.dataset.type === type;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  // Active filter chips
  const chips = [];
  if (query) chips.push(`<span class="filter-chip">Search: "${escapeHtml(query)}" <a href="#/" aria-label="Clear search">${ICONS.close}</a></span>`);
  if (mode === 'saved') chips.push(`<span class="filter-chip">Saved items only <a href="#/" aria-label="Show all">${ICONS.close}</a></span>`);
  if (mode === 'trending') chips.push(`<span class="filter-chip">Trending only <a href="#/" aria-label="Show all">${ICONS.close}</a></span>`);
  const chipBox = $('#activeFilters');
  chipBox.innerHTML = chips.join('');
  chipBox.hidden = chips.length === 0;
}

function refreshLibrary({ scroll = false } = {}) {
  updateLibraryHeader();
  renderCategoryPills();
  state.filtered = computeFilteredItems();
  state.visibleCount = getItemsPerPage();
  $('#contentGrid').innerHTML = '';
  appendGridBatch();

  if (scroll) {
    $('#librarySection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function appendGridBatch() {
  const grid = $('#contentGrid');
  const slice = state.filtered.slice(0, state.visibleCount);
  const startIndex = grid.children.length;
  const newItems = slice.slice(startIndex);

  if (newItems.length) {
    const html = newItems.map((item, i) => renderCard(item, i)).join('');
    grid.insertAdjacentHTML('beforeend', html);
    hydrateImages(grid);
  }

  const total = state.filtered.length;
  const shown = Math.min(state.visibleCount, total);
  $('#resultCount').textContent = total ? `${total} item${total === 1 ? '' : 's'}` : '0 items';
  $('#emptyState').hidden = total > 0;

  const hasMore = shown < total;
  const loadBtn = $('#loadMoreBtn');
  loadBtn.hidden = !hasMore;
  if (hasMore) loadBtn.textContent = `Load More (${total - shown} more)`;
  $('#gridEndMessage').hidden = hasMore || total === 0 || total <= getItemsPerPage();
}

function loadMoreGridBatch() {
  if (state.visibleCount >= state.filtered.length) return;
  const spinner = $('#gridSpinner');
  spinner.hidden = false;

  // Chhota smooth delay taaki loading transition natural lage
  setTimeout(() => {
    state.visibleCount += getItemsPerPage();
    appendGridBatch();
    spinner.hidden = true;
  }, 180);
}

/* --------------------------------------------------------------------------
 *  DETAIL VIEW (Movie / App Page + Quality/Platform Downloads + Related Feed)
 * -------------------------------------------------------------------------- */
function renderDetailView(id) {
  const item = state.itemMap.get(id);
  const view = $('#detailView');

  if (!item) {
    view.innerHTML = `
      <div class="container not-found-box">
        <div class="empty-icon">🎬</div>
        <h2>Content Not Found</h2>
        <p>Yeh movie ya app shayad remove ya draft kar di gayi hai.</p>
        <a href="#/" class="btn btn-primary">← Back to Home</a>
      </div>`;
    document.title = `Not Found — ${state.settings.site_name || 'pcodo.in'}`;
    return;
  }

  state.detail.item = item;
  state.detail.selectedDownload = item.type === 'app'
    ? Math.max(0, item.downloads.indexOf(getBestAppDownload(item)))
    : 0;

  document.title = `${item.title} (${item.year || item.version || ''}) Download — ${state.settings.site_name || 'pcodo.in'}`;

  const isApp = item.type === 'app';
  const saved = state.saved.has(item.id);
  const parentRoute = isApp ? `#/apps/${encodeURIComponent(item.category)}` : `#/movies/${encodeURIComponent(item.category)}`;
  const typeRoute = isApp ? '#/apps' : '#/movies';

  const metaBoxes = [
    item.rating ? `<span class="rating-pill">${ICONS.star} ${item.rating.toFixed(1)} Rating</span>` : '',
    item.year ? `<span class="meta-box">📅 ${escapeHtml(item.year)}</span>` : '',
    item.durationOrSize ? `<span class="meta-box">${isApp ? '💾' : '⏱️'} ${escapeHtml(item.durationOrSize)}</span>` : '',
    item.language ? `<span class="meta-box">🌐 ${escapeHtml(item.language)}</span>` : '',
    item.version ? `<span class="meta-box">🏷️ v${escapeHtml(item.version)}</span>` : '',
    `<span class="quality-pill">${escapeHtml(item.topBadge)}</span>`
  ].filter(Boolean).join('');

  const infoRows = [
    ['Content Type', isApp ? 'Application / Software' : (item.category === 'web-series' ? 'Web Series' : 'Movie')],
    ['Category', `${item.categoryIcon} ${item.categoryName}`],
    [isApp ? 'Developer' : 'Director', item.creator],
    ['Language', item.language],
    [isApp ? 'Size' : 'Duration', item.durationOrSize],
    isApp && item.version ? ['Version', item.version] : null,
    ['Rating', item.rating ? `⭐ ${item.rating.toFixed(1)} / ${isApp ? '5' : '10'}` : ''],
    ['Release Year', item.year],
    ['Added On', item.createdAt],
    ['Available Links', `${item.downloads.length}`]
  ].filter(Boolean).filter(([, val]) => val !== '' && val !== undefined && val !== null);

  const seenTags = new Set();
  const genreChips = [...item.genre, ...item.tags]
    .filter((t) => {
      const key = String(t).trim().toLowerCase();
      if (!key || seenTags.has(key)) return false;
      seenTags.add(key);
      return true;
    })
    .slice(0, 7)
    .map((g) => `<span class="genre-chip">${escapeHtml(g)}</span>`).join('');

  view.innerHTML = `
    <div class="detail-backdrop">
      <img class="detail-backdrop-img" src="${escapeHtml(item.backdrop || item.poster)}" alt="" data-fallback="${escapeHtml(item.title)}" data-is-app="${isApp ? 1 : 0}" />
      <div class="detail-backdrop-overlay"></div>
    </div>

    <div class="container detail-hero">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#/">Home</a><span>/</span>
        <a href="${typeRoute}">${isApp ? 'Apps' : 'Movies'}</a><span>/</span>
        <a href="${parentRoute}">${escapeHtml(item.categoryName)}</a><span>/</span>
        <span class="current">${escapeHtml(item.title)}</span>
      </nav>

      <div class="detail-hero-grid">
        <img class="detail-poster ${isApp ? 'is-app' : ''}" src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)}" data-fallback="${escapeHtml(item.title)}" data-is-app="${isApp ? 1 : 0}" />

        <div class="detail-hero-info">
          <span class="detail-kicker">${escapeHtml(item.categoryIcon)} ${escapeHtml(item.categoryName)} ${item.trending ? '• 🔥 Trending' : ''}</span>
          <h1 class="detail-title">${escapeHtml(item.title)}</h1>
          <div class="detail-meta">${metaBoxes}</div>
          <p class="detail-short">${escapeHtml(item.shortDescription)}</p>
        </div>

        <div class="detail-actions">
          <button type="button" class="btn btn-primary" data-action="scroll-download">
            ${ICONS.download} ${isApp ? 'Download App' : 'Download Now'}
          </button>
          ${item.trailerUrl && getYouTubeId(item.trailerUrl) ? `
            <button type="button" class="btn btn-glass" data-action="trailer" data-id="${escapeHtml(item.id)}">
              ${ICONS.play} Watch Trailer
            </button>` : ''}
          <button type="button" class="btn btn-glass ${saved ? 'action-btn-saved' : ''}" data-action="bookmark" data-id="${escapeHtml(item.id)}" aria-pressed="${saved}">
            ${saved ? ICONS.bookmarkFilled : ICONS.bookmark} ${saved ? 'Saved' : 'My List'}
          </button>
          <button type="button" class="btn btn-glass" data-action="share" data-id="${escapeHtml(item.id)}">
            ${ICONS.share} Share
          </button>
        </div>
      </div>
    </div>

    <div class="container detail-body">
      <div class="detail-main-col">
        <section class="detail-panel">
          <h2 class="panel-title">${isApp ? '📋 About this App' : '📖 Storyline / Overview'}</h2>
          <div class="overview-text">${escapeHtml(item.description)}</div>
          ${genreChips ? `<div class="genre-chips">${genreChips}</div>` : ''}
        </section>

        <section class="detail-panel" id="downloadPanel" tabindex="-1">
          <h2 class="panel-title">${ICONS.download} ${isApp ? 'Download for Your Device' : 'Select Quality & Download'}</h2>
          <div id="downloadPanelContent">${isApp ? renderAppDownloads(item) : renderMovieDownloads(item)}</div>
        </section>
      </div>

      <aside class="detail-sidebar">
        <div class="detail-panel">
          <h2 class="panel-title">ℹ️ Information</h2>
          <dl class="info-list">
            ${infoRows.map(([k, v]) => `<div class="info-row"><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
          </dl>
        </div>
        <div class="detail-panel share-card">
          <h3 class="panel-title" style="justify-content:center">Enjoying pcodo.in?</h3>
          <p>Is page ka link dosto ke saath share karein.</p>
          <button type="button" class="btn btn-glass btn-block btn-sm" data-action="share" data-id="${escapeHtml(item.id)}">
            ${ICONS.share} Copy Page Link
          </button>
        </div>
      </aside>
    </div>

    <section class="container section-block" id="relatedSection">
      <div class="section-header">
        <div>
          <span class="section-eyebrow">Keep Exploring</span>
          <h2 class="section-title">More Like This &amp; Recommended</h2>
        </div>
        <a href="${typeRoute}" class="btn btn-glass btn-sm">View All ${ICONS.arrowRight}</a>
      </div>
      <div class="card-grid" id="relatedGrid"></div>
      <div class="load-more-zone">
        <div class="spinner" id="relatedSpinner" hidden></div>
        <button type="button" class="btn btn-glass" id="relatedMoreBtn" hidden>Show More Recommendations</button>
        <p class="end-message" id="relatedEndMessage" hidden>That's all for now — <a href="#/" style="color:var(--primary);font-weight:700">back to home →</a></p>
        <div id="detailSentinel" aria-hidden="true"></div>
      </div>
    </section>
  `;

  hydrateImages(view);
  setupRelatedFeed(item);
  if (state.detailObserver) state.detailObserver.disconnect();
  observeDetailSentinel();
}

function renderMovieDownloads(item) {
  if (!item.downloads.length) {
    return `<p class="overview-text" style="color:var(--text-muted)">Download links jald add kiye jayenge. Kripya baad mein check karein.</p>`;
  }
  const selected = Math.min(state.detail.selectedDownload, item.downloads.length - 1);
  state.detail.selectedDownload = selected;

  const cards = item.downloads.map((d, idx) => `
    <button type="button" class="quality-option ${idx === selected ? 'selected' : ''}" data-action="select-quality" data-index="${idx}" aria-pressed="${idx === selected}">
      <span class="quality-check">${ICONS.check}</span>
      <span class="quality-option-badge">${escapeHtml(d.qualityOrPlatform)}</span>
      <span class="quality-option-label">${escapeHtml(d.label)}</span>
      <span class="quality-option-meta">
        <span>${escapeHtml(d.format || 'MP4')}</span>
        <span>${escapeHtml(d.fileSize || '')}</span>
      </span>
    </button>`).join('');

  const active = item.downloads[selected];
  return `
    <div class="quality-grid">${cards}</div>
    <div class="download-main-bar">
      <button type="button" class="btn btn-primary" data-action="download" data-index="${selected}">
        ${ICONS.download} Download ${escapeHtml(active.qualityOrPlatform)} ${active.fileSize ? `(${escapeHtml(active.fileSize)})` : ''}
      </button>
      ${active.mirrorUrl ? `
        <button type="button" class="btn btn-glass" data-action="download-mirror" data-index="${selected}">
          ${ICONS.external} Mirror / Backup Server
        </button>` : ''}
    </div>`;
}

function renderAppDownloads(item) {
  if (!item.downloads.length) {
    return `<p class="overview-text" style="color:var(--text-muted)">Is app ke download links jald available honge.</p>`;
  }
  const ordered = item.downloads
    .map((d, idx) => ({ d, idx }))
    .sort((a, b) => {
      const aMatch = normalizePlatform(a.d.qualityOrPlatform) === state.os ? 0 : 1;
      const bMatch = normalizePlatform(b.d.qualityOrPlatform) === state.os ? 0 : 1;
      return aMatch - bMatch;
    });

  const osName = PLATFORM_LABELS[state.os] || 'Windows';
  const rows = ordered.map(({ d, idx }) => {
    const plat = normalizePlatform(d.qualityOrPlatform);
    const isRec = plat === state.os;
    return `
      <div class="platform-row ${isRec ? 'recommended' : ''}">
        <div class="platform-row-left">
          <span class="platform-row-icon">${ICONS[plat] || ICONS.download}</span>
          <div>
            <div class="platform-row-title">
              ${escapeHtml(d.label)}
              ${isRec ? '<span class="recommended-tag">Recommended</span>' : ''}
            </div>
            <div class="platform-row-meta">
              ${escapeHtml(d.qualityOrPlatform)} ${d.format ? `• ${escapeHtml(d.format)}` : ''} ${d.fileSize ? `• ${escapeHtml(d.fileSize)}` : ''}
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button type="button" class="btn ${isRec ? 'btn-primary' : 'btn-glass'} btn-sm" data-action="download" data-index="${idx}">
            ${ICONS.download} Download
          </button>
          ${d.mirrorUrl ? `<button type="button" class="btn btn-glass btn-sm" data-action="download-mirror" data-index="${idx}" title="Mirror link" aria-label="Mirror link">${ICONS.external}</button>` : ''}
        </div>
      </div>`;
  }).join('');

  return `
    <div class="detected-os-note">${ICONS[state.os] || ''} Your device detected: ${escapeHtml(osName)}</div>
    <div class="platform-download-list">${rows}</div>`;
}

/** Related items: same category → same type/tags → trending → baaki sab */
function buildRelatedPool(current) {
  const currentTags = new Set([...current.tags, ...current.genre].map((s) => s.toLowerCase()));
  return state.items
    .filter((i) => i.id !== current.id)
    .map((i) => {
      let score = 0;
      if (i.category === current.category) score += 10;
      if (i.type === current.type) score += 4;
      if (current.type === 'app') {
        const sharedPlat = i.platforms.filter((p) => current.platforms.includes(p)).length;
        score += sharedPlat * 2;
      }
      const sharedTags = [...i.tags, ...i.genre].filter((t) => currentTags.has(t.toLowerCase())).length;
      score += sharedTags * 1.5;
      if (i.trending) score += 1;
      score += i.rating / 25;
      return { item: i, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);
}

function setupRelatedFeed(item) {
  state.detail.relatedPool = buildRelatedPool(item);
  state.detail.relatedVisible = 0;
  appendRelatedBatch();
}

function appendRelatedBatch() {
  const grid = $('#relatedGrid');
  if (!grid) return;
  const pool = state.detail.relatedPool;
  const nextCount = Math.min(pool.length, state.detail.relatedVisible + CONFIG.relatedBatchSize);
  const batch = pool.slice(state.detail.relatedVisible, nextCount);
  state.detail.relatedVisible = nextCount;

  if (batch.length) {
    grid.insertAdjacentHTML('beforeend', batch.map((it, idx) => renderCard(it, idx)).join(''));
    hydrateImages(grid);
  }

  const hasMore = state.detail.relatedVisible < pool.length;
  $('#relatedMoreBtn').hidden = !hasMore;
  $('#relatedEndMessage').hidden = hasMore;
}

/* --------------------------------------------------------------------------
 *  SPA HASH ROUTER
 * Routes:
 *   #/                        → Home (All)
 *   #/movies  #/movies/:cat   → Movies catalog
 *   #/apps    #/apps/:plat    → Apps catalog
 *   #/trending                → Trending catalog
 *   #/saved                   → My List
 *   #/search/:query           → Search results
 *   #/item/:id                → Movie / App detail page
 *   #/about                   → About & Contact
 * -------------------------------------------------------------------------- */
function parseHash() {
  const raw = (window.location.hash || '#/').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean).map((p) => {
    try { return decodeURIComponent(p); } catch { return p; }
  });
  const head = (parts[0] || '').toLowerCase();

  if (head === 'item' && parts[1]) {
    return { name: 'detail', itemId: parts[1], type: 'all', category: 'all', query: '', mode: 'all' };
  }
  if (head === 'about') {
    return { name: 'about', type: 'all', category: 'all', query: '', mode: 'all', itemId: '' };
  }
  if (head === 'movies') {
    return { name: 'home', nav: 'movies', type: 'movie', category: parts[1] || 'all', query: '', mode: 'all', itemId: '' };
  }
  if (head === 'apps') {
    return { name: 'home', nav: 'apps', type: 'app', category: parts[1] || 'all', query: '', mode: 'all', itemId: '' };
  }
  if (head === 'trending') {
    return { name: 'home', nav: 'trending', type: 'all', category: 'all', query: '', mode: 'trending', itemId: '' };
  }
  if (head === 'saved') {
    return { name: 'home', nav: 'saved', type: 'all', category: 'all', query: '', mode: 'saved', itemId: '' };
  }
  if (head === 'search') {
    return { name: 'home', nav: '', type: 'all', category: 'all', query: parts.slice(1).join('/') || '', mode: 'all', itemId: '' };
  }
  return { name: 'home', nav: 'home', type: 'all', category: 'all', query: '', mode: 'all', itemId: '' };
}

function handleRoute(isInitial = false) {
  const prev = state.route;
  const next = parseHash();
  state.route = next;

  closeMobileNav();
  hideSearchSuggestions();

  // Sync header search input with URL query
  const searchInput = $('#searchInput');
  if (searchInput.value !== next.query) searchInput.value = next.query;
  updateSearchClearBtn();

  // Active nav highlight
  const activeNav = next.name === 'about' ? 'about' : next.name === 'detail' ? '' : (next.nav || 'home');
  $$('[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === activeNav);
  });

  const homeView = $('#homeView');
  const detailView = $('#detailView');
  const aboutSection = $('#aboutSection');

  if (next.name === 'detail') {
    homeView.hidden = true;
    aboutSection.hidden = true;
    detailView.hidden = false;
    renderDetailView(next.itemId);
    window.scrollTo({ top: 0, behavior: isInitial ? 'auto' : 'smooth' });
  } else if (next.name === 'about') {
    homeView.hidden = true;
    detailView.hidden = true;
    aboutSection.hidden = false;
    document.title = `${state.settings.about_title || 'About Us'} — ${state.settings.site_name || 'pcodo.in'}`;
    window.scrollTo({ top: 0, behavior: isInitial ? 'auto' : 'smooth' });
    observeReveals();
  } else {
    homeView.hidden = false;
    detailView.hidden = true;
    aboutSection.hidden = false;
    document.title = `${state.settings.site_name || 'pcodo.in'} — Movies, Web Series & Multi-Platform Apps`;

    const isPlainHome = next.type === 'all' && next.category === 'all' && next.mode === 'all' && !next.query;
    const cameFromOtherView = prev.name !== 'home';
    const filterChanged = prev.type !== next.type || prev.category !== next.category || prev.mode !== next.mode || prev.query !== next.query;

    refreshLibrary({ scroll: !isInitial && !cameFromOtherView && (!isPlainHome || filterChanged) });
    observeReveals();

    if (cameFromOtherView && !isPlainHome) {
      $('#librarySection').scrollIntoView({ behavior: isInitial ? 'auto' : 'smooth', block: 'start' });
    } else if (!isInitial) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

/* --------------------------------------------------------------------------
 *  INTERSECTION OBSERVERS (Reveal + Infinite Scroll)
 * -------------------------------------------------------------------------- */
function setupRevealObserver() {
  if (!('IntersectionObserver' in window)) {
    $$('.reveal').forEach((el) => el.classList.add('in-view'));
    return;
  }
  state.revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        state.revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
}

function observeReveals() {
  $$('.reveal:not(.in-view)').forEach((el) => {
    if (state.revealObserver) state.revealObserver.observe(el);
    else el.classList.add('in-view');
  });
}

function setupInfiniteObservers() {
  if (!('IntersectionObserver' in window)) return;

  state.gridObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && state.route.name === 'home' && state.visibleCount < state.filtered.length) {
      loadMoreGridBatch();
    }
  }, { rootMargin: '350px 0px' });
  state.gridObserver.observe($('#scrollSentinel'));
}

function observeDetailSentinel() {
  const sentinel = $('#detailSentinel');
  if (!sentinel || !('IntersectionObserver' in window)) return;

  state.detailObserver = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || state.route.name !== 'detail') return;
    if (state.detail.relatedVisible < state.detail.relatedPool.length) {
      const spinner = $('#relatedSpinner');
      if (spinner) spinner.hidden = false;
      setTimeout(() => {
        appendRelatedBatch();
        if (spinner) spinner.hidden = true;
      }, 180);
    }
  }, { rootMargin: '300px 0px' });

  state.detailObserver.observe(sentinel);
}

/* --------------------------------------------------------------------------
 *  SEARCH (Debounced Live Suggestions + Keyboard Navigation)
 * -------------------------------------------------------------------------- */
function runSearchSuggestions(query) {
  const box = $('#searchSuggestions');
  const q = query.trim();
  state.search.selectedIndex = -1;

  if (q.length < 1) {
    hideSearchSuggestions();
    return;
  }

  const results = state.items
    .map((item) => ({ item, score: scoreSearch(item, q) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.item.rating - a.item.rating)
    .slice(0, 6)
    .map((x) => x.item);

  state.search.results = results;

  if (!results.length) {
    box.innerHTML = `<div class="suggestion-empty">"${escapeHtml(q)}" ke liye koi result nahi mila.</div>`;
  } else {
    const escapedQuery = escapeHtml(q);
    const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');

    box.innerHTML = results.map((item, idx) => {
      const isApp = item.type === 'app';
      const highlighted = escapeHtml(item.title).replace(regex, '<mark>$1</mark>');
      return `
        <a href="#/item/${encodeURIComponent(item.id)}" class="suggestion-item" role="option" data-suggestion-index="${idx}" aria-selected="false">
          <img class="suggestion-thumb ${isApp ? 'is-app' : ''}" src="${escapeHtml(item.poster || placeholderImage(item.title, isApp))}" alt="" loading="lazy" data-fallback="${escapeHtml(item.title)}" data-is-app="${isApp ? 1 : 0}" />
          <div class="suggestion-meta">
            <div class="suggestion-title">${highlighted}</div>
            <div class="suggestion-sub">${isApp ? '📦 App' : '🎬 Movie'} • ${escapeHtml(item.categoryName)} • ⭐ ${item.rating.toFixed(1)}</div>
          </div>
        </a>`;
    }).join('') + `<a href="#/search/${encodeURIComponent(q)}" class="suggestion-footer">See all results for "${escapedQuery}" →</a>`;
    hydrateImages(box);
  }

  box.hidden = false;
  $('#searchInput').setAttribute('aria-expanded', 'true');
}

function hideSearchSuggestions() {
  $('#searchSuggestions').hidden = true;
  $('#searchInput').setAttribute('aria-expanded', 'false');
  state.search.selectedIndex = -1;
}

function updateSearchClearBtn() {
  const input = $('#searchInput');
  const btn = $('#searchClearBtn');
  if (!input || !btn) return;
  const isMobile = window.matchMedia('(max-width: 640px)').matches;
  const focused = document.activeElement === input;
  btn.hidden = !(input.value.length > 0 || (isMobile && focused));
}

function moveSearchSelection(delta) {
  const options = $$('.suggestion-item', $('#searchSuggestions'));
  if (!options.length) return;
  state.search.selectedIndex = (state.search.selectedIndex + delta + options.length) % options.length;
  options.forEach((opt, idx) => {
    const active = idx === state.search.selectedIndex;
    opt.classList.toggle('selected', active);
    opt.setAttribute('aria-selected', String(active));
    if (active) opt.scrollIntoView({ block: 'nearest' });
  });
}

/* --------------------------------------------------------------------------
 *  DOWNLOAD MODAL (Countdown + Safe Direct & Mirror Links)
 * -------------------------------------------------------------------------- */
function openDownloadModal(item, downloadIndex, useMirror = false) {
  const dl = item.downloads[downloadIndex];
  if (!dl) return;

  const url = useMirror ? (dl.mirrorUrl || dl.url) : dl.url;
  if (!url) {
    showToast('Download link available nahi hai.', 'error');
    return;
  }

  closeDownloadModal(); // clear any previous countdown

  $('#dlModalTitle').textContent = item.title;
  $('#dlModalSubtitle').textContent = `${dl.label} ${dl.format ? `• ${dl.format}` : ''} ${dl.fileSize ? `• ${dl.fileSize}` : ''}`;

  const direct = $('#dlDirectLink');
  direct.href = url;
  direct.innerHTML = `${ICONS.download} Download Now ${dl.format ? `(.${escapeHtml(dl.format.toLowerCase().split(' ')[0])})` : ''}`;

  const mirror = $('#dlMirrorLink');
  if (dl.mirrorUrl && !useMirror) {
    mirror.href = dl.mirrorUrl;
    mirror.hidden = false;
  } else {
    mirror.hidden = true;
  }

  openModal('downloadModal');

  let seconds = parseInt(state.settings.download_countdown, 10);
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 3;
  seconds = Math.min(seconds, 15);

  const bar = $('#dlProgressBar');
  const text = $('#dlCountdownText');
  const wrap = $('#dlProgressWrap');

  if (seconds === 0) {
    wrap.hidden = true;
    triggerDownload(url, item.title);
    return;
  }

  wrap.hidden = false;
  const totalMs = seconds * 1000;
  const startTime = performance.now();
  let triggered = false;
  let lastWhole = seconds + 1;

  text.textContent = `Your download will start in ${seconds}s…`;
  bar.style.width = '0%';

  function tick(now) {
    const elapsed = now - startTime;
    const pct = Math.min(100, (elapsed / totalMs) * 100);
    bar.style.width = `${pct}%`;

    const remaining = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
    if (remaining !== lastWhole && remaining > 0) {
      lastWhole = remaining;
      text.textContent = `Your download will start in ${remaining}s…`;
    }

    if (elapsed >= totalMs) {
      if (!triggered) {
        triggered = true;
        text.textContent = '✅ Download started! Check your browser downloads.';
        triggerDownload(url, item.title);
      }
      state.downloadTimer = null;
      return;
    }
    state.downloadTimer = requestAnimationFrame(tick);
  }

  state.downloadTimer = requestAnimationFrame(tick);
}

function triggerDownload(url, title) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer nofollow';
  // Same-origin files ke liye download attribute, cross-origin par server headers decide karte hain
  if (url.startsWith('assets/') || url.startsWith('/')) a.setAttribute('download', '');
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast(`Download started: ${title}`, 'success');
}

function closeDownloadModal() {
  if (state.downloadTimer) {
    cancelAnimationFrame(state.downloadTimer);
    state.downloadTimer = null;
  }
  closeModal('downloadModal');
}

/* --------------------------------------------------------------------------
 *  TRAILER MODAL, GENERIC MODAL & TOASTS
 * -------------------------------------------------------------------------- */
function openTrailerModal(item) {
  const videoId = getYouTubeId(item.trailerUrl);
  if (!videoId) {
    showToast('Trailer available nahi hai.', 'error');
    return;
  }
  $('#trailerModalTitle').textContent = `${item.title} — Official Trailer`;
  $('#trailerFrameWrap').innerHTML = `
    <iframe
      src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
      title="${escapeHtml(item.title)} trailer"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  openModal('trailerModal');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  const focusable = modal.querySelector('a[href], button:not([disabled])');
  if (focusable) setTimeout(() => focusable.focus(), 50);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (id === 'trailerModal') $('#trailerFrameWrap').innerHTML = ''; // stop video audio
  if ($$('.modal-backdrop:not([hidden])').length === 0) {
    document.body.classList.remove('modal-open');
  }
}

function showToast(message, type = 'info') {
  const container = $('#toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'status');

  const icon = type === 'success' ? '✅' : type === 'error' ? '⚠️' : 'ℹ️';
  toast.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 280);
  }, 3200);
}

/* --------------------------------------------------------------------------
 *  BOOKMARKS (My List) & SHARE
 * -------------------------------------------------------------------------- */
function updateSavedCount() {
  const badge = $('#savedCount');
  badge.textContent = String(state.saved.size);
  badge.hidden = state.saved.size === 0;
}

function toggleBookmark(id) {
  const item = state.itemMap.get(id);
  if (!item) return;

  const isNowSaved = !state.saved.has(id);
  if (isNowSaved) state.saved.add(id);
  else state.saved.delete(id);

  saveJsonStorage(CONFIG.storageKeys.saved, [...state.saved]);
  updateSavedCount();
  syncBookmarkButtons(id, isNowSaved);
  showToast(isNowSaved ? `Saved "${item.title}" to My List` : `Removed "${item.title}" from My List`, 'success');

  if (state.route.mode === 'saved' && state.route.name === 'home') {
    refreshLibrary();
  }
}

function syncBookmarkButtons(id, saved) {
  $$(`[data-action="bookmark"][data-id="${CSS.escape(id)}"]`).forEach((btn) => {
    btn.classList.toggle('saved', saved);
    btn.classList.toggle('action-btn-saved', saved && btn.classList.contains('btn'));
    btn.setAttribute('aria-pressed', String(saved));
    if (btn.classList.contains('btn')) {
      btn.innerHTML = `${saved ? ICONS.bookmarkFilled : ICONS.bookmark} ${saved ? 'Saved' : 'My List'}`;
    } else {
      btn.innerHTML = saved ? ICONS.bookmarkFilled : ICONS.bookmark;
      btn.setAttribute('aria-label', `${saved ? 'Remove from' : 'Save to'} My List`);
    }
  });
}

async function shareItem(id) {
  const item = state.itemMap.get(id);
  const url = window.location.href;
  const title = item ? `${item.title} — ${state.settings.site_name || 'pcodo.in'}` : (state.settings.site_name || 'pcodo.in');
  const text = item ? `Check out ${item.title} on ${state.settings.site_name || 'pcodo.in'}!` : title;

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(url);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast('Link copied to clipboard!', 'success');
  } catch {
    showToast('Link copy nahi ho paya.', 'error');
  }
}

/* --------------------------------------------------------------------------
 *  EVENT BINDING (Event Delegation — fast & memory safe)
 * -------------------------------------------------------------------------- */
function closeMobileNav() {
  $('#mobileNav').hidden = true;
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
}

function bindGlobalEvents() {
  window.addEventListener('hashchange', () => handleRoute(false));

  // Sticky header shadow + Back to top visibility
  const header = $('#siteHeader');
  const backToTop = $('#backToTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    backToTop.hidden = y < 500;
  }, { passive: true });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Theme toggle
  $('#themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    saveJsonStorage(CONFIG.storageKeys.theme, current);
  });

  // Mobile menu
  $('#mobileMenuBtn').addEventListener('click', () => {
    const nav = $('#mobileNav');
    nav.hidden = !nav.hidden;
    $('#mobileMenuBtn').setAttribute('aria-expanded', String(!nav.hidden));
  });

  // Announcement dismiss
  $('#announcementClose').addEventListener('click', () => {
    saveJsonStorage(CONFIG.storageKeys.announcement, $('#announcementLink').textContent);
    $('#announcementBar').hidden = true;
  });

  // Search events
  const searchInput = $('#searchInput');
  const debouncedSuggest = debounce((q) => runSearchSuggestions(q), 140);

  searchInput.addEventListener('input', (e) => {
    updateSearchClearBtn();
    debouncedSuggest(e.target.value);
  });
  searchInput.addEventListener('focus', () => {
    updateSearchClearBtn();
    if (searchInput.value.trim()) runSearchSuggestions(searchInput.value);
  });
  searchInput.addEventListener('blur', () => setTimeout(updateSearchClearBtn, 120));
  window.addEventListener('resize', updateSearchClearBtn);

  const clearBtn = $('#searchClearBtn');
  clearBtn.addEventListener('mousedown', (e) => e.preventDefault());
  clearBtn.addEventListener('click', () => {
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    if (searchInput.value) {
      searchInput.value = '';
      hideSearchSuggestions();
    }
    if (isMobile) searchInput.blur();
    else searchInput.focus();
    updateSearchClearBtn();
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSearchSelection(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearchSelection(-1); }
    else if (e.key === 'Escape') { hideSearchSuggestions(); searchInput.blur(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (state.search.selectedIndex >= 0 && state.search.results[state.search.selectedIndex]) {
        window.location.hash = `#/item/${encodeURIComponent(state.search.results[state.search.selectedIndex].id)}`;
      } else {
        const q = searchInput.value.trim();
        window.location.hash = q ? `#/search/${encodeURIComponent(q)}` : '#/';
      }
      hideSearchSuggestions();
      searchInput.blur();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchBox')) hideSearchSuggestions();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === 'Escape') {
      closeDownloadModal();
      closeModal('trailerModal');
      closeMobileNav();
      hideSearchSuggestions();
    }
  });

  // Spotlight hover pause + dot clicks
  const spotlight = $('#heroSpotlight');
  spotlight.addEventListener('mouseenter', () => clearInterval(state.spotlight.timer));
  spotlight.addEventListener('mouseleave', startSpotlightAutoPlay);
  spotlight.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-slide-to]');
    if (dot) {
      setSpotlightSlide(Number(dot.dataset.slideTo));
      startSpotlightAutoPlay();
    }
  });

  // Trending carousel arrows
  const track = $('#trendingTrack');
  const scrollTrend = (dir) => track.scrollBy({ left: dir * Math.min(track.clientWidth * 0.8, 700), behavior: 'smooth' });
  $('#trendPrev').addEventListener('click', () => scrollTrend(-1));
  $('#trendNext').addEventListener('click', () => scrollTrend(1));

  // Sort & Type tabs
  $('#sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    refreshLibrary();
  });

  $$('.type-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const type = tab.dataset.type;
      if (type === 'movie') window.location.hash = '#/movies';
      else if (type === 'app') window.location.hash = '#/apps';
      else window.location.hash = '#/';
    });
  });

  // Category pills
  $('#categoryPills').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-category]');
    if (!pill) return;
    const cat = pill.dataset.category;
    const { type, mode, query } = state.route;

    if (cat === 'all') {
      if (mode === 'trending') window.location.hash = '#/trending';
      else if (mode === 'saved') window.location.hash = '#/saved';
      else if (query) window.location.hash = `#/search/${encodeURIComponent(query)}`;
      else window.location.hash = type === 'movie' ? '#/movies' : type === 'app' ? '#/apps' : '#/';
      return;
    }

    // Specific category select hua → catalog mode mein clean category URL
    const catObj = state.categories.find((c) => c.id === cat);
    const base = (type === 'app' || (type === 'all' && catObj && catObj.type === 'app')) ? 'apps' : 'movies';
    window.location.hash = `#/${base}/${encodeURIComponent(cat)}`;
  });

  // Load more buttons & reset filters
  $('#loadMoreBtn').addEventListener('click', loadMoreGridBatch);
  $('#resetFiltersBtn').addEventListener('click', () => {
    searchInput.value = '';
    state.sort = 'latest';
    $('#sortSelect').value = 'latest';
    window.location.hash = '#/';
  });

  $('#copySiteLinkBtn').addEventListener('click', () => {
    const base = window.location.href.split('#')[0];
    copyText(base);
  });

  // Global click delegation for dynamic buttons
  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const id = closeBtn.dataset.closeModal;
      if (id === 'downloadModal') closeDownloadModal();
      else closeModal(id);
      return;
    }

    // Backdrop click closes modal
    if (e.target.classList.contains('modal-backdrop')) {
      if (e.target.id === 'downloadModal') closeDownloadModal();
      else closeModal(e.target.id);
      return;
    }

    if (e.target.closest('#relatedMoreBtn')) {
      appendRelatedBatch();
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    switch (action) {
      case 'bookmark':
        e.preventDefault();
        e.stopPropagation();
        if (id) toggleBookmark(id);
        break;

      case 'quick-download': {
        e.preventDefault();
        e.stopPropagation();
        const item = state.itemMap.get(id);
        if (item) openDownloadModal(item, Number(actionEl.dataset.index) || 0);
        break;
      }

      case 'scroll-download': {
        const panel = $('#downloadPanel');
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
          panel.focus({ preventScroll: true });
        }
        break;
      }

      case 'select-quality':
        if (state.detail.item) {
          state.detail.selectedDownload = Number(actionEl.dataset.index) || 0;
          $('#downloadPanelContent').innerHTML = renderMovieDownloads(state.detail.item);
        }
        break;

      case 'download':
        if (state.detail.item) openDownloadModal(state.detail.item, Number(actionEl.dataset.index) || 0, false);
        break;

      case 'download-mirror':
        if (state.detail.item) openDownloadModal(state.detail.item, Number(actionEl.dataset.index) || 0, true);
        break;

      case 'trailer': {
        const item = state.itemMap.get(id);
        if (item) openTrailerModal(item);
        break;
      }

      case 'share':
        shareItem(id);
        break;

      default:
        break;
    }
  });

  // Direct & Mirror click inside modal → stop countdown & show feedback
  $('#dlDirectLink').addEventListener('click', () => {
    if (state.downloadTimer) {
      cancelAnimationFrame(state.downloadTimer);
      state.downloadTimer = null;
      $('#dlCountdownText').textContent = '✅ Download started! Check your browser downloads.';
      $('#dlProgressBar').style.width = '100%';
    }
  });
}

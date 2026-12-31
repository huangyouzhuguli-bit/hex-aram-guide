// Dynamic Riot Data Dragon helper with graceful offline SVG fallback

const FALLBACK_VERSION = '16.12.1';
let cachedVersion = null;
let versionListeners = [];

const ROLE_COLORS = {
  poke: ['#0ea5e9', '#a855f7'],
  adc: ['#f59e0b', '#ef4444'],
  mage: ['#6366f1', '#06b6d4'],
  fighter: ['#ef4444', '#f97316'],
  tank: ['#22c55e', '#0d9488'],
  support: ['#2dd4bf', '#3b82f6']
};

export function getDDragonVersion() {
  return cachedVersion || FALLBACK_VERSION;
}

export function onVersionLoaded(cb) {
  versionListeners.push(cb);
}

export async function initDDragonVersion() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch('https://ddragon.leagueoflegends.com/api/versions.json', {
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return FALLBACK_VERSION;
    const list = await res.json();
    if (Array.isArray(list) && list[0]) {
      cachedVersion = list[0];
      versionListeners.forEach(fn => fn(cachedVersion));
      return cachedVersion;
    }
  } catch {
    clearTimeout(timer);
  }
  return FALLBACK_VERSION;
}

export function getChampIconUrl(champId) {
  const v = getDDragonVersion();
  return `https://ddragon.leagueoflegends.com/cdn/${v}/img/champion/${champId}.png`;
}

export function getItemIconUrl(itemId) {
  if (Number(itemId) >= 9000) {
    const customNames = { 9001: ['无穷', 'AD'], 9002: ['猎魔', 'AD'] };
    const [lbl, cat] = customNames[itemId] || ['新装', 'AD'];
    return makeItemFallbackSvg(lbl, cat);
  }
  const v = getDDragonVersion();
  return `https://ddragon.leagueoflegends.com/cdn/${v}/img/item/${itemId}.png`;
}

export function makeChampFallbackSvg(name, role = 'mage') {
  const [c1, c2] = ROLE_COLORS[role] || ROLE_COLORS.mage;
  const label = (name || '?').slice(0, 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="80" height="80" fill="#0d1726"/>
    <rect x="4" y="4" width="72" height="72" rx="10" fill="url(#g)" fill-opacity="0.28" stroke="${c1}" stroke-width="2" stroke-opacity="0.7"/>
    <text x="40" y="47" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="24" font-weight="700" fill="#f0e6d2" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function makeItemFallbackSvg(name, cat = 'AP') {
  const colorMap = {
    AP: '#38bdf8',
    AD: '#f59e0b',
    TANK: '#22c55e',
    SUP: '#2dd4bf',
    BOOT: '#cbd5e1',
    START: '#c89b3c'
  };
  const col = colorMap[cat] || '#c89b3c';
  const ch = (name || '装').slice(0, 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="8" fill="#0e1929" stroke="${col}" stroke-width="2" stroke-opacity="0.75"/>
    <text x="32" y="38" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="16" font-weight="700" fill="${col}" text-anchor="middle">${ch}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Attach safe image error handler globally via window helper
window.__hexFallback = function (img, type, label, tag) {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = type === 'champ'
    ? makeChampFallbackSvg(label, tag)
    : makeItemFallbackSvg(label, tag);
};

import { PATCH_META, ITEMS, ROLE_FILTERS } from './data/meta.js';
import { AUGMENTS, AUGMENT_MAP } from './data/augments.js';
import { COMBO_ARCHETYPES } from './data/combos.js';
import { CHAMPIONS, CHAMP_MAP } from './data/champions.js';
import { analyzeEnemyComp } from './data/counters.js';
import { initDDragonVersion, getChampIconUrl, getItemIconUrl, onVersionLoaded } from './utils/ddragon.js';

// ==================== App State ====================
const FAV_KEY = 'hex_aram_favs_v1';
const loadFavs = () => {
  try {
    return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
  } catch {
    return new Set();
  }
};
const saveFavs = (set) => {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...set]));
  } catch { /* ignore */ }
};

const state = {
  tab: 'builder',
  // Builder
  heroSearch: '',
  roleFilter: 'all',
  favOnly: false,
  sortMode: 'fun', // 'fun' | 'opgg'
  selectedChampId: 'TwistedFate',
  selectedBuildIdx: 0,
  pickedRounds: [null, null, null, null], // augment ids for rounds 1..4
  dealOffer: null, // { roundIdx, cards: [id, id, id] }
  enemyIds: [], // up to 5 enemy champion ids
  enemyQuery: '',
  wizardStep: 0, // 0=对面, 1=3级, 2=7级, 3=11级, 4=15级, 5=总结
  builderViewAll: false,
  // Tree
  treeArchId: null,
  treeCardId: 'jeweled_gauntlet',
  treeSearch: '',
  treeTier: 'all',
  // Fun
  funFilter: 'all',
  // Codex
  codexSearch: '',
  codexTier: 'all',
  codexTag: 'all',
  // Modal picker
  pickerRoundIdx: 0,
  modalSearch: '',
  modalTier: 'all',
  // Favorites
  favs: loadFavs()
};

const TIER_LABEL = {
  prismatic: '棱彩',
  gold: '黄金',
  silver: '白银'
};

// ==================== Helpers ====================
function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function getSelectedChamp() {
  return CHAMP_MAP[state.selectedChampId] || CHAMPIONS[0];
}

function getSelectedBuild(champ = getSelectedChamp()) {
  return champ.builds[state.selectedBuildIdx] || champ.builds[0];
}

function champImgHtml(champ, cls = 'hero-avatar') {
  const url = getChampIconUrl(champ.id);
  const safeName = champ.name.replace(/'/g, '');
  return `<img class="${cls}" src="${url}" alt="${champ.name}" loading="lazy" onerror="window.__hexFallback(this,'champ','${safeName}','${champ.role}')" />`;
}

function itemChipHtml(itemId) {
  const item = ITEMS[itemId];
  if (!item) return '';
  const url = getItemIconUrl(itemId);
  const safeName = item.name.replace(/'/g, '');
  return `
    <div class="item-chip" title="${item.name} · ${item.short}">
      <img src="${url}" alt="${item.name}" loading="lazy" onerror="window.__hexFallback(this,'item','${safeName}','${item.cat}')" />
      <div>
        <div class="item-chip-name">${item.name}</div>
        <div class="item-chip-short">${item.short}</div>
      </div>
    </div>`;
}

// Compute dynamic follow-up recommendations & avoid list given picked cards + current champ/build
function computeSynergyPlan(champ, build, pickedIds, enemyIds = state.enemyIds) {
  const picked = pickedIds.filter(Boolean);
  const pickedSet = new Set(picked);
  const enemyChamps = (enemyIds || []).map(id => CHAMP_MAP[id]).filter(Boolean);
  const enemyAnalysis = analyzeEnemyComp(enemyChamps, champ, build);
  const counterAugSet = new Set(enemyAnalysis?.counterAugIds || []);

  // Score every unpicked augment
  const scoreMap = new Map();
  const reasonMap = new Map();
  const avoidMap = new Map();

  // Base avoid from champion build
  for (const aid of (build.avoidIds || [])) {
    avoidMap.set(aid, `${champ.name}（${build.name}）与该卡机制冲突或收益极低。`);
  }

  // Base starter priority from champion build
  (build.bestStarterIds || []).forEach((id, idx) => {
    if (!pickedSet.has(id) && AUGMENT_MAP[id]) {
      scoreMap.set(id, (scoreMap.get(id) || 0) + (60 - idx * 5));
      reasonMap.set(id, `${champ.name}本流派核心契合卡`);
    }
  });

  // Enemy-comp counter boosts!
  (enemyAnalysis?.counterAugIds || []).forEach((id) => {
    if (!pickedSet.has(id) && AUGMENT_MAP[id] && !avoidMap.has(id)) {
      scoreMap.set(id, (scoreMap.get(id) || 0) + 52);
      const prev = reasonMap.get(id);
      reasonMap.set(id, prev ? `【针对对面推荐】${prev}` : '【针对对面阵容】当前对面非常怕这张卡！');
    }
  });

  // Apply synergies & anti-synergies from EVERY picked card!
  picked.forEach((pid, pIdx) => {
    const pAug = AUGMENT_MAP[pid];
    if (!pAug) return;
    const weight = pIdx === 0 ? 1.35 : 1.0;

    (pAug.followUps || []).forEach((fu) => {
      if (pickedSet.has(fu.id) || !AUGMENT_MAP[fu.id]) return;
      const gBonus = fu.grade === 'S' ? 85 : fu.grade === 'A' ? 58 : 35;
      scoreMap.set(fu.id, (scoreMap.get(fu.id) || 0) + gBonus * weight);
      reasonMap.set(fu.id, `与【${pAug.name}】联动：${fu.reason}`);
    });

    (pAug.antiSynergies || []).forEach((anti) => {
      avoidMap.set(anti.id, `与已选【${pAug.name}】冲突：${anti.reason}`);
      scoreMap.delete(anti.id);
    });
  });

  // Remove avoided cards from recommendations
  for (const badId of avoidMap.keys()) {
    scoreMap.delete(badId);
  }

  // Also add champ match bonus
  for (const [id, sc] of scoreMap.entries()) {
    const aug = AUGMENT_MAP[id];
    if (aug?.bestChamps?.includes(champ.id)) {
      scoreMap.set(id, sc + 18);
    }
  }

  const recommendations = [...scoreMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 9)
    .map(([id, score]) => ({
      aug: AUGMENT_MAP[id],
      score,
      grade: score >= 130 ? 'S' : score >= 75 ? 'A' : 'B',
      isCounterBoost: counterAugSet.has(id),
      reason: reasonMap.get(id) || '与当前阵容契合'
    }));

  const avoids = [...avoidMap.entries()]
    .filter(([id]) => AUGMENT_MAP[id] && !pickedSet.has(id))
    .map(([id, reason]) => ({ aug: AUGMENT_MAP[id], reason }));

  // Detect matched archetype
  let matchedArch = null;
  if (picked.length > 0) {
    let bestHits = 0;
    for (const arch of COMBO_ARCHETYPES) {
      let hits = 0;
      if (arch.triggerIds.includes(picked[0])) hits += 2;
      arch.steps.forEach(st => st.ids.forEach(sid => {
        if (pickedSet.has(sid)) hits += 1;
      }));
      if (hits > bestHits) {
        bestHits = hits;
        matchedArch = arch;
      }
    }
  }

  // Check item pivot hint from Round 1 card
  const firstAug = picked[0] ? AUGMENT_MAP[picked[0]] : null;
  const itemPivot = firstAug?.itemPivot || null;

  return { picked, recommendations, avoids, matchedArch, itemPivot, enemyAnalysis, enemyChamps };
}

// Score a single candidate card during random deal simulation
function evaluateDealCandidate(id, plan, build) {
  if (plan.avoids.some(a => a.aug.id === id)) {
    return { badge: '避坑别拿', cls: 'TRAP', note: plan.avoids.find(a => a.aug.id === id).reason };
  }
  const rec = plan.recommendations.find(r => r.aug.id === id);
  if (rec) {
    const label = rec.grade === 'S' ? '天胡必拿' : rec.grade === 'A' ? '强力联动' : '优质补强';
    return { badge: label, cls: rec.grade, note: rec.reason };
  }
  const aug = AUGMENT_MAP[id];
  if (build.bestStarterIds?.includes(id)) {
    return { badge: '本流派核心', cls: 'S', note: '非常适合该流派开局或中期强化。' };
  }
  if (aug?.bestChamps?.includes(getSelectedChamp().id)) {
    return { badge: '英雄契合', cls: 'A', note: `对 ${getSelectedChamp().name} 收益很高。` };
  }
  return { badge: '普通过渡', cls: 'B', note: '与主线无强联动，有更优可刷掉。' };
}

// ==================== Render: Navigation ====================
function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
  if (tab === 'tree') renderTreeTab();
  if (tab === 'fun') renderFunTab();
  if (tab === 'codex') renderCodexTab();
  if (tab === 'builder') renderBuilderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== Render: Tab 1 (Hero Builder) ====================
function renderRoleFilters() {
  const wrap = document.getElementById('roleFilters');
  wrap.innerHTML = ROLE_FILTERS.map(r => `
    <button class="role-pill ${state.roleFilter === r.id ? 'active' : ''}" data-role="${r.id}">
      ${r.icon} ${r.label}
    </button>
  `).join('');
  wrap.querySelectorAll('.role-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.roleFilter = btn.dataset.role;
      renderRoleFilters();
      renderHeroList();
    });
  });
}

function opggBadgeHtml(champ, full = false) {
  if (!champ.opggRank) return `<span class="tier-badge ${champ.tier}">${champ.tier}</span>`;
  const cls = champ.opggRank <= 21 ? 'top' : champ.opggRank >= 150 ? 'warn' : '';
  const txt = full ? `OP.GG #${champ.opggRank} / 173 · ${champ.opggTier}` : `#${champ.opggRank} ${champ.opggTier}`;
  return `<span class="opgg-pill ${cls}" title="OP.GG 16.24 实时梯队与排名">${txt}</span>`;
}

function getFilteredChamps() {
  const q = state.heroSearch.trim().toLowerCase();
  const list = CHAMPIONS.filter(c => {
    if (state.favOnly && !state.favs.has(c.id)) return false;
    if (state.roleFilter !== 'all') {
      const roles = [c.role, ...(c.secondaryRoles || [])];
      if (!roles.includes(state.roleFilter)) return false;
    }
    if (!q) return true;
    const hay = [c.name, c.title, c.id, ...(c.aliases || []), ...(c.tags || [])].join(' ').toLowerCase();
    return hay.includes(q);
  });
  if (state.sortMode === 'opgg') {
    return list.sort((a, b) => (a.opggRank || 999) - (b.opggRank || 999));
  }
  return list;
}

function renderHeroList() {
  const list = getFilteredChamps();
  const q = state.heroSearch.trim().toLowerCase();
  document.getElementById('heroCountText').textContent = `共 ${list.length} 位英雄`;
  const wrap = document.getElementById('heroList');
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state">没有找到匹配的英雄，试试搜 “劲夫”、“蛮王”、“老司机”、“蛤蟆”、“EZ”、“寒冰” 等外号。</div>`;
    return;
  }
  wrap.innerHTML = list.map(c => {
    let matchedAlias = '';
    if (q && !c.name.toLowerCase().includes(q)) {
      matchedAlias = (c.aliases || []).find(a => a.toLowerCase().includes(q)) || '';
    }
    return `
    <button class="hero-item ${c.id === state.selectedChampId ? 'active' : ''}" data-champ="${c.id}">
      ${champImgHtml(c, 'hero-avatar')}
      <div class="hero-info">
        <div class="hero-name-row">
          <span class="hero-name">${c.name}</span>
          ${opggBadgeHtml(c, false)}
          ${state.favs.has(c.id) ? '<span class="hero-fav-dot">★</span>' : ''}
        </div>
        <div class="hero-tags-mini">${matchedAlias ? `外号命中：${matchedAlias} · ` : ''}${c.tags.join(' · ')}</div>
      </div>
    </button>
  `;
  }).join('');

  wrap.querySelectorAll('.hero-item').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedChampId = btn.dataset.champ;
      state.selectedBuildIdx = 0;
      state.pickedRounds = [null, null, null, null];
      state.dealOffer = null;
      state.wizardStep = state.enemyIds.length ? 1 : 0;
      renderHeroList();
      renderBuilderMain();
    });
  });
}

function renderEnemyPanelHtml(plan) {
  const enemies = plan.enemyChamps || [];
  const analysis = plan.enemyAnalysis;
  const q = state.enemyQuery.trim().toLowerCase();
  const enemySet = new Set(state.enemyIds);
  const dropdownMatches = q
    ? CHAMPIONS.filter(c => !enemySet.has(c.id) && [c.name, c.title, c.id, ...(c.aliases || [])].join(' ').toLowerCase().includes(q)).slice(0, 7)
    : [];

  return `
    <div class="panel-card enemy-panel">
      <div class="block-head" style="margin-bottom:10px;">
        <div>
          <h2 class="block-title" style="color:#fda4af;">⚔ 对面是谁？（最多填 5 个 · 提前教你应付 & 怎么操作）</h2>
          <p class="block-sub">输入对面英雄或外号（如：机器人、提莫、奶妈、塞恩、凯影、死歌），自动为你加出重伤/破甲/金身/水银靴和操作口诀！</p>
        </div>
        ${enemies.length ? `<button class="mini-toggle" id="btnClearEnemies">↺ 清空对面</button>` : ''}
      </div>

      <div class="enemy-top-row">
        <div class="enemy-search-wrap">
          <div class="search-box">
            <span class="search-ico" style="color:#fda4af;">+</span>
            <input type="text" id="enemySearchInput" value="${state.enemyQuery.replace(/"/g, '&quot;')}" placeholder="${enemies.length >= 5 ? '已满 5 个对面英雄' : '添加对面英雄/外号...'}" ${enemies.length >= 5 ? 'disabled' : ''} autocomplete="off" />
          </div>
          ${dropdownMatches.length ? `
            <div class="enemy-dropdown" id="enemyDropdown">
              ${dropdownMatches.map(c => `
                <button class="enemy-opt" data-add-enemy="${c.id}">
                  ${champImgHtml(c, '')}
                  <span>${c.name}</span>
                  <small>${c.title}</small>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="enemy-slots-row">
          ${enemies.map(e => `
            <span class="enemy-slot-chip">
              ${champImgHtml(e, '')}
              <span>${e.name}</span>
              <button data-remove-enemy="${e.id}" title="移除">×</button>
            </span>
          `).join('') || `<span style="font-size:12px;color:var(--text-muted);">还没添加对面阵容（加载界面时随手填 1~5 个就能实时应对）</span>`}
        </div>
      </div>

      ${analysis ? `
        <div class="enemy-analysis-grid">
          <div>
            <div class="enemy-alerts-list">
              ${analysis.alerts.map(a => `
                <div class="enemy-alert-box ${a.level}">
                  <strong>${a.title}</strong>
                  <span>${a.desc}</span>
                </div>
              `).join('')}
            </div>
            ${analysis.microTips.length ? `
              <div class="enemy-micro-tips">
                <div class="item-group-title" style="color:#fda4af;margin-bottom:2px;">🎮 局内实操口诀（看到对面这些人怎么打）</div>
                ${analysis.microTips.map(t => `
                  <div class="micro-tip-row">
                    ${champImgHtml(t.champ, '')}
                    <span>${t.text}</span>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="counter-items-box">
            <div class="item-group-title" style="color:var(--gold-bright);">🛡 针对这套对面 · 优先补这些克制装</div>
            ${analysis.counterItems.length ? `
              <div class="item-icons-row" style="flex-direction:column;align-items:stretch;">
                ${analysis.counterItems.map(ci => {
                  const it = ITEMS[ci.id];
                  if (!it) return '';
                  return `
                    <div class="item-chip counter-item-badge">
                      <img src="${getItemIconUrl(ci.id)}" alt="${it.name}" loading="lazy" onerror="window.__hexFallback(this,'item','${it.name.replace(/'/g, '')}','${it.cat}')" />
                      <div>
                        <div class="item-chip-name">${it.name}<span class="counter-tag">针对对面</span></div>
                        <div class="item-chip-short">${ci.why}</div>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            ` : `<div style="font-size:12px;color:var(--text-muted);">目前没有必须变阵的极端威胁，按主线正常出装即可。</div>`}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderLayeredJourneyHtml(champ, build, plan, nextEmptyIdx) {
  const ea = plan.enemyAnalysis;
  const counterItems = ea?.counterItems || [];
  const recBootId = counterItems.some(x => x.id === 3111) ? 3111
    : counterItems.some(x => x.id === 3047) ? 3047
    : counterItems.some(x => x.id === 3009) ? 3009
    : build.boots;

  // Picked cards or preview recommendations slice per layer
  const starterPool = (build.bestStarterIds || []).filter(id => AUGMENT_MAP[id]).slice(0, 3)
    .map((id, i) => ({ aug: AUGMENT_MAP[id], grade: i === 0 ? 'S' : 'A', isCounterBoost: false, reason: `${build.name} 首选开局，抓到直接定流派！` }));

  const layerConfigs = [
    {
      idx: 0,
      title: '第 1 层 · 3级开局',
      cardHint: '先定流派引擎：拿了哪张点一下，下方第 2/3/4 层立刻自动帮你排好！',
      cands: starterPool,
      items: build.startItems,
      counterInsert: null,
      itemNote: '出门先买这些散件！前期出装倾向会引导系统多刷同类海克斯。'
    },
    {
      idx: 1,
      title: '第 2 层 · 7级中期',
      cardHint: '围绕第 1 张卡找联动搭档（有红色【针对对面】标签优先考虑）',
      cands: plan.recommendations.slice(0, 3),
      items: [build.coreItems[0], recBootId].filter(Boolean),
      counterInsert: counterItems[0] || null,
      itemNote: recBootId !== build.boots
        ? `已根据对面阵容自动建议把鞋子换成【${ITEMS[recBootId]?.name}】！`
        : '做出第一件核心装 + 鞋子，战力开始成型。'
    },
    {
      idx: 2,
      title: '第 3 层 · 11级成型',
      cardHint: '补足暴击/特效/急速乘区，或拿保命无敌卡防对面秒人',
      cands: plan.recommendations.slice(state.pickedRounds[1] ? 0 : 3, state.pickedRounds[1] ? 3 : 6),
      items: build.coreItems.slice(1, 3).filter(Boolean),
      counterInsert: counterItems[1] || null,
      itemNote: '核心三件套全部到位！此时你的海克斯联动伤害开始起飞。'
    },
    {
      idx: 3,
      title: '第 4 层 · 15级终局',
      cardHint: '最后一张补短板：伤害够了拿保命/移速，缺伤害补斩杀',
      cands: plan.recommendations.slice(state.pickedRounds[2] ? 0 : 6, state.pickedRounds[2] ? 3 : 9),
      items: (build.luxuryItems || []).slice(0, 3),
      counterInsert: counterItems[2] || null,
      itemNote: '收尾神装阶段：优先根据对面坦度/回血/爆发补最后两件！'
    }
  ];

  const makeCounterChip = (ci) => {
    if (!ci || !ITEMS[ci.id]) return '';
    const it = ITEMS[ci.id];
    return `
      <div class="item-chip counter-item-badge" title="${ci.why}">
        <img src="${getItemIconUrl(ci.id)}" alt="${it.name}" loading="lazy" onerror="window.__hexFallback(this,'item','${it.name.replace(/'/g, '')}','${it.cat}')" />
        <div>
          <div class="item-chip-name">${it.name}<span class="counter-tag">针对</span></div>
          <div class="item-chip-short">${ci.why}</div>
        </div>
      </div>`;
  };

  return `
    <div class="journey-list">
      ${layerConfigs.map(lc => {
        const pickedId = state.pickedRounds[lc.idx];
        const pickedAug = pickedId ? AUGMENT_MAP[pickedId] : null;
        const isActive = lc.idx === nextEmptyIdx;
        const candsToShow = lc.cands.length ? lc.cands : plan.recommendations.slice(0, 3);
        const alreadyInItems = lc.counterInsert && lc.items.includes(lc.counterInsert.id);

        return `
          <div class="journey-layer ${pickedAug ? 'done' : ''} ${isActive ? 'active' : ''}">
            <div class="layer-header">
              <div class="layer-step-badge">
                <span class="layer-step-num">${pickedAug ? '✓' : lc.idx + 1}</span>
                <span>${lc.title}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:11.5px;color:var(--text-muted);">${lc.cardHint}</span>
                <button class="mini-toggle" data-open-picker="${lc.idx}">${pickedAug ? '更换本层卡' : '+ 自选任意卡'}</button>
              </div>
            </div>

            ${pickedAug ? `
              <div class="layer-picked-row ${pickedAug.tier}">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                    <strong style="font-size:14px;">已选：${pickedAug.name}</strong>
                    <span class="rarity-pill ${pickedAug.tier}">${TIER_LABEL[pickedAug.tier]}</span>
                  </div>
                  <div style="font-size:12px;color:var(--text-dim);margin-top:2px;">${pickedAug.effect}</div>
                </div>
                <button class="slot-clear" data-clear-idx="${lc.idx}" title="撤回此卡">×</button>
              </div>
            ` : `
              <div class="layer-cands-grid">
                ${candsToShow.map(item => `
                  <button class="aug-card ${item.aug.tier}" data-layer-pick="${item.aug.id}" data-layer-idx="${lc.idx}">
                    <div class="aug-top">
                      <span class="aug-name">${item.aug.name}</span>
                      <span style="display:inline-flex;gap:4px;align-items:center;">
                        ${item.isCounterBoost ? '<span class="enemy-boost-tag">针对对面</span>' : ''}
                        <span class="grade-badge ${item.grade}">${item.grade}</span>
                        <span class="rarity-pill ${item.aug.tier}">${TIER_LABEL[item.aug.tier]}</span>
                      </span>
                    </div>
                    <div class="aug-effect">${item.aug.effect}</div>
                    <div class="aug-reason">${item.reason}</div>
                  </button>
                `).join('')}
              </div>
            `}

            <div class="layer-arrow">↓ 这一层紧跟着买这些装备</div>
            <div class="layer-items-strip">
              ${lc.items.map(itemChipHtml).join('')}
              ${lc.counterInsert && !alreadyInItems ? makeCounterChip(lc.counterInsert) : ''}
              <span class="layer-item-note">💡 ${lc.itemNote}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderStepWizardHtml(champ, build, plan) {
  const ea = plan.enemyAnalysis;
  const counterItems = ea?.counterItems || [];
  const recBootId = counterItems.some(x => x.id === 3111) ? 3111
    : counterItems.some(x => x.id === 3047) ? 3047
    : counterItems.some(x => x.id === 3009) ? 3009
    : build.boots;

  const starterPool = (build.bestStarterIds || []).filter(id => AUGMENT_MAP[id]).slice(0, 3)
    .map((id, i) => ({ aug: AUGMENT_MAP[id], grade: i === 0 ? 'S' : 'A', isCounterBoost: false, reason: `${build.name} 首选开局，抓到直接定流派！` }));

  const roundDefs = [
    {
      step: 1, idx: 0, short: '3级·卡1', title: '第 1 步（3 级）· 选开局卡 ＋ 买出门装',
      hint: '点下面你拿到的第 1 张卡，会自动跳到 7 级告诉你下一步！',
      cands: starterPool,
      items: build.startItems,
      counterInsert: null,
      itemNote: '先买这些出门散件，出装倾向会引导系统多刷同类海克斯。',
      itemLabel: '出门立刻买'
    },
    {
      step: 2, idx: 1, short: '7级·卡2', title: '第 2 步（7 级）· 选联动卡 ＋ 首件装备与鞋子',
      hint: '围绕你刚拿的第 1 张卡挑搭档（带【针对对面】标签优先拿）',
      cands: plan.recommendations.slice(0, 3),
      items: [build.coreItems[0], recBootId].filter(Boolean),
      counterInsert: counterItems[0] || null,
      itemNote: recBootId !== build.boots
        ? `已根据对面阵容，自动建议把鞋子换成【${ITEMS[recBootId]?.name}】！`
        : '先合成第一件核心装 + 鞋子，中期立刻发力。',
      itemLabel: '这一阶段马上买'
    },
    {
      step: 3, idx: 2, short: '11级·卡3', title: '第 3 步（11 级）· 补乘区/保命 ＋ 核心大件成型',
      hint: '伤害够了补无敌/护盾卡防暴毙，缺伤害继续叠暴击/急速！',
      cands: plan.recommendations.slice(0, 3),
      items: build.coreItems.slice(1, 3).filter(Boolean),
      counterInsert: counterItems[1] || null,
      itemNote: '核心三件套到位，你的海克斯联动伤害开始质变！',
      itemLabel: '核心大件继续补'
    },
    {
      step: 4, idx: 3, short: '15级·卡4', title: '第 4 步（15 级）· 最后一卡 ＋ 终局神装收尾',
      hint: '补齐最后短板，准备决胜团！',
      cands: plan.recommendations.slice(0, 3),
      items: (build.luxuryItems || []).slice(0, 3),
      counterInsert: counterItems[2] || null,
      itemNote: '收尾神装：根据对面坦度/回血/刺客选最后两件。',
      itemLabel: '最后两件收尾装'
    }
  ];

  const makeCounterChip = (ci) => {
    if (!ci || !ITEMS[ci.id]) return '';
    const it = ITEMS[ci.id];
    return `
      <div class="item-chip counter-item-badge" title="${ci.why}">
        <img src="${getItemIconUrl(ci.id)}" alt="${it.name}" loading="lazy" onerror="window.__hexFallback(this,'item','${it.name.replace(/'/g, '')}','${it.cat}')" />
        <div>
          <div class="item-chip-name">${it.name}<span class="counter-tag">针对</span></div>
          <div class="item-chip-short">${ci.why}</div>
        </div>
      </div>`;
  };

  const s = state.wizardStep;
  const barNodes = [
    { step: 0, top: '加载', label: '对面是谁', sub: plan.enemyChamps.length ? `已填 ${plan.enemyChamps.length} 人` : '可跳过', done: plan.enemyChamps.length > 0 },
    ...roundDefs.map(r => {
      const aid = state.pickedRounds[r.idx];
      return {
        step: r.step,
        top: r.short,
        label: aid ? AUGMENT_MAP[aid].name : '选卡+出装',
        sub: aid ? '已完成' : '待进行',
        done: Boolean(aid)
      };
    })
  ];

  let stageHtml = '';
  if (s === 0) {
    stageHtml = `
      ${renderEnemyPanelHtml(plan)}
      <div class="wizard-nav-footer" style="margin-top:12px;">
        <span style="font-size:12px;color:var(--text-muted);">提示：对面没看清也可以先跳过，随时点上方进度条回来补。</span>
        <button class="action-btn primary" data-wiz-goto="1">
          ${plan.enemyChamps.length ? '下一步：进入 3 级选卡 →' : '先不填对面，直接进 3 级选卡 →'}
        </button>
      </div>
    `;
  } else if (s >= 1 && s <= 4) {
    const rd = roundDefs[s - 1];
    const pickedId = state.pickedRounds[rd.idx];
    const pickedAug = pickedId ? AUGMENT_MAP[pickedId] : null;
    const cands = rd.cands.length ? rd.cands : plan.recommendations.slice(0, 3);
    const alreadyIn = rd.counterInsert && rd.items.includes(rd.counterInsert.id);

    // Compact avoid reminder (max 3 pills so it stays calm!)
    const miniAvoids = plan.avoids.slice(0, 3);

    stageHtml = `
      <div class="wizard-stage-card">
        <div class="block-head" style="margin-bottom:10px;">
          <div>
            <h2 class="block-title" style="font-size:16px;">${rd.title}</h2>
            <p class="block-sub">${rd.hint}</p>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="action-btn primary" id="btnDealRandom" style="padding:6px 11px;font-size:12px;">🎲 模拟发牌</button>
            <button class="compact-toggle-link" data-open-picker="${rd.idx}">+ 表外自选</button>
          </div>
        </div>

        ${state.dealOffer && state.dealOffer.roundIdx === rd.idx ? `
          <div class="deal-sim-box" style="margin-top:0;margin-bottom:12px;">
            <div class="block-head" style="margin-bottom:6px;">
              <strong style="color:#7dd3fc;">🎲 模拟发牌三选一（系统已标注联动评级）</strong>
              <button class="mini-toggle" id="btnRerollDeal">↻ 换一批</button>
            </div>
            <div class="deal-cards-row">
              ${state.dealOffer.cards.map(cid => {
                const aug = AUGMENT_MAP[cid];
                const ev = evaluateDealCandidate(cid, plan, build);
                return `
                  <button class="aug-card ${aug.tier}" data-deal-pick="${cid}">
                    <div class="aug-top">
                      <span class="aug-name">${aug.name}</span>
                      <span class="grade-badge ${ev.cls}">${ev.badge}</span>
                    </div>
                    <div class="aug-effect">${aug.effect}</div>
                    <div class="aug-reason">${ev.note}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        ${pickedAug ? `
          <div class="layer-picked-row ${pickedAug.tier}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                <strong style="font-size:15px;">✔ 已选：${pickedAug.name}</strong>
                <span class="rarity-pill ${pickedAug.tier}">${TIER_LABEL[pickedAug.tier]}</span>
              </div>
              <div style="font-size:12.5px;color:var(--text-dim);margin-top:3px;">${pickedAug.effect}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button class="compact-toggle-link" data-open-picker="${rd.idx}">重选</button>
              <button class="slot-clear" data-clear-idx="${rd.idx}" title="撤回此卡">×</button>
            </div>
          </div>
        ` : `
          <div class="layer-cands-grid">
            ${cands.map(item => `
              <button class="aug-card ${item.aug.tier}" data-wiz-pick="${item.aug.id}" data-wiz-idx="${rd.idx}">
                <div class="aug-top">
                  <span class="aug-name">${item.aug.name}</span>
                  <span style="display:inline-flex;gap:4px;align-items:center;">
                    ${item.isCounterBoost ? '<span class="enemy-boost-tag">针对对面</span>' : ''}
                    <span class="grade-badge ${item.grade}">${item.grade}</span>
                    <span class="rarity-pill ${item.aug.tier}">${TIER_LABEL[item.aug.tier]}</span>
                  </span>
                </div>
                <div class="aug-effect">${item.aug.effect}</div>
                <div class="aug-reason">${item.reason}</div>
              </button>
            `).join('')}
          </div>
        `}

        <div class="layer-arrow">↓ ${rd.itemLabel}（选完卡紧跟着买）</div>
        <div class="layer-items-strip">
          ${rd.items.map(itemChipHtml).join('')}
          ${rd.counterInsert && !alreadyIn ? makeCounterChip(rd.counterInsert) : ''}
          <span class="layer-item-note">💡 ${rd.itemNote}</span>
        </div>

        ${(s >= 2 && build.thresholdNote) ? `
          <div class="threshold-box" style="margin-top:10px;margin-bottom:0;">
            <div class="threshold-head">
              <strong>🎯 本流派成型阈值</strong>
              ${build.sourceCredit ? `<span class="source-tag">${build.sourceCredit}</span>` : ''}
            </div>
            <div class="threshold-text">${build.thresholdNote}</div>
          </div>
        ` : ''}

        ${(s >= 2 && build.variantBuilds?.length) ? `
          <div class="variants-block" style="margin-top:10px;margin-bottom:0;">
            <div class="item-group-title" style="color:var(--gold-bright);margin-bottom:6px;">🔀 分支六神装（按你抽到的搭档卡高亮）</div>
            <div class="variants-list">
              ${build.variantBuilds.map(vb => {
                const matched = vb.triggerId && state.pickedRounds.includes(vb.triggerId);
                return `
                  <div class="variant-row ${matched ? 'matched' : ''}">
                    <div class="variant-label">${matched ? '✅ ' : ''}${vb.label}</div>
                    <div class="item-icons-row">${vb.items.map(itemChipHtml).join('')}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        ${miniAvoids.length ? `
          <div class="avoid-strip" style="margin-top:10px;padding:8px 11px;">
            <div class="avoid-title" style="margin-bottom:4px;font-size:11.5px;">⚠ 别误拿：${miniAvoids.map(a => `<strong>${a.aug.name}</strong>`).join('、')}</div>
          </div>
        ` : ''}

        <div class="wizard-nav-footer">
          <button class="action-btn" data-wiz-goto="${s - 1}">← 上一步</button>
          <span style="font-size:12px;color:var(--text-muted);">
            技能加点：<strong>${build.skillOrder}</strong>
          </span>
          <button class="action-btn primary" data-wiz-goto="${s === 4 ? 5 : s + 1}">
            ${s === 4 ? '完成！看本局总览 →' : `下一步：${s === 1 ? '7级' : s === 2 ? '11级' : '15级'}选卡 →`}
          </button>
        </div>
      </div>
    `;
  } else {
    // Step 5: Clean Final Summary
    stageHtml = `
      <div class="wizard-stage-card">
        <div class="block-head" style="margin-bottom:10px;">
          <div>
            <h2 class="block-title" style="font-size:16px;">🎉 本局成型总览 · ${champ.name} · ${build.name}</h2>
            <p class="block-sub">可直接点右上角「复制配卡」发给开黑队友，或点上面步骤回去微调。</p>
          </div>
          <button class="action-btn" id="btnResetDraft">↺ 新开一局</button>
        </div>
        <div class="summary-grid-2">
          <div class="item-group">
            <div class="item-group-title">4 轮海克斯卡片</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${PATCH_META.draftRounds.map((rd, idx) => {
                const a = state.pickedRounds[idx] ? AUGMENT_MAP[state.pickedRounds[idx]] : null;
                return `<div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span style="color:var(--text-muted);">第 ${rd.round} 轮 (${rd.level})</span>
                  ${a ? `<strong>${a.name} <span class="rarity-pill ${a.tier}">${TIER_LABEL[a.tier]}</span></strong>` : `<button class="mini-toggle" data-wiz-goto="${idx + 1}">去选</button>`}
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="item-group">
            <div class="item-group-title">完整推荐出装 & 鞋子</div>
            <div class="item-icons-row">${[...build.coreItems, recBootId, ...(build.luxuryItems || []).slice(0, 2)].map(itemChipHtml).join('')}</div>
          </div>
        </div>
        ${plan.enemyAnalysis?.microTips?.length ? `
          <div class="enemy-micro-tips" style="margin-top:12px;">
            <div class="item-group-title" style="color:#fda4af;">🎮 对阵操作口诀</div>
            ${plan.enemyAnalysis.microTips.map(t => `<div class="micro-tip-row">${champImgHtml(t.champ, '')}<span>${t.text}</span></div>`).join('')}
          </div>
        ` : ''}
        <div class="tips-row">
          <div class="tip-box"><strong>✔ 核心玩法：</strong>${build.tips}</div>
          <div class="tip-box warn"><strong>⚠ 避坑提示：</strong>${build.trapNote}</div>
        </div>
        <div class="wizard-nav-footer">
          <button class="action-btn" data-wiz-goto="4">← 回看 15 级</button>
          <button class="action-btn primary" data-wiz-goto="0">↺ 修改对面阵容</button>
        </div>
      </div>
    `;
  }

  // Compact rough roadmap rows for non-active steps (calm 1-line preview!)
  const roadmapRows = roundDefs
    .filter(r => r.step !== s && s !== 5)
    .map(r => {
      const aid = state.pickedRounds[r.idx];
      const itemNames = r.items.map(id => ITEMS[id]?.name).filter(Boolean).join(' + ');
      return `
        <button class="roadmap-row ${aid ? 'done' : ''}" data-wiz-goto="${r.step}">
          <span><strong>${aid ? '✓ ' : ''}${r.short}</strong> · ${aid ? `已选【${AUGMENT_MAP[aid].name}】` : `推荐：${r.cands.slice(0, 2).map(x => x.aug.name).join(' / ')}`}</span>
          <span style="color:#7dd3fc;">出装：${itemNames} →</span>
        </button>
      `;
    }).join('');

  return `
    <div class="panel-card" style="padding:14px 16px;">
      <div class="block-head" style="margin-bottom:10px;">
        <div>
          <span style="font-size:13px;font-weight:800;color:var(--gold-bright);">🎮 跟着游戏流程走 · 一步一步看，不眼花</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button class="compact-toggle-link ${state.builderViewAll ? 'active' : ''}" id="btnToggleViewAll">☰ 展开全览</button>
          <button class="compact-toggle-link" id="btnResetDraft">↺ 重置</button>
        </div>
      </div>

      <div class="wizard-bar">
        ${barNodes.map(n => `
          <button class="wiz-node ${n.done ? 'done' : ''} ${s === n.step ? 'active' : ''}" data-wiz-goto="${n.step}">
            <div class="wiz-node-top"><span>${n.top}</span><span>${n.done ? '✓' : ''}</span></div>
            <div class="wiz-node-label">${n.label}</div>
            <div class="wiz-node-sub">${n.sub}</div>
          </button>
        `).join('')}
      </div>

      ${stageHtml}

      ${roadmapRows ? `
        <div class="roadmap-mini">
          <div style="font-size:11px;color:var(--text-muted);padding-left:2px;">后续大概路线预览（点任意一行可提前查看）：</div>
          ${roadmapRows}
        </div>
      ` : ''}
    </div>
  `;
}

function renderBuilderMain() {
  const champ = getSelectedChamp();
  const build = getSelectedBuild(champ);
  const plan = computeSynergyPlan(champ, build, state.pickedRounds);
  const nextEmptyIdx = state.pickedRounds.findIndex(x => !x);
  const isFav = state.favs.has(champ.id);
  const firstPicked = Boolean(state.pickedRounds[0]);

  const container = document.getElementById('builderMain');
  container.innerHTML = `
    <!-- Hero Banner + Playstyle Switcher -->
    <div class="panel-card">
      <div class="hero-banner">
        <div class="hero-banner-left">
          ${champImgHtml(champ, 'hero-avatar-lg')}
          <div>
            <div class="hero-title-line">
              <h1>${champ.name}</h1>
              <span class="hero-sub-title">${champ.title}</span>
              ${opggBadgeHtml(champ, true)}
            </div>
            <p class="hero-highlight">${champ.highlightNote}</p>
            <div class="hero-chip-row">
              ${champ.tags.map((t, i) => `<span class="meta-chip ${i === 0 ? 'fun' : i === 1 ? 'gold' : ''}">${t}</span>`).join('')}
              <span class="meta-chip gold">爽感 ${'★'.repeat(champ.funScore)}</span>
            </div>
          </div>
        </div>
        <div class="hero-banner-actions">
          <button class="action-btn fav ${isFav ? 'active' : ''}" id="btnToggleFav">${isFav ? '★ 已收藏' : '☆ 收藏英雄'}</button>
          <button class="action-btn" id="btnCopyPlan">⧉ 复制配卡</button>
        </div>
      </div>

      <div class="build-switcher">
        ${champ.builds.map((b, idx) => `
          <button class="build-tab ${idx === state.selectedBuildIdx ? 'active' : ''}" data-bidx="${idx}">
            <span>${b.name}</span>
            <span class="build-badge ${b.isFun ? '' : 'steady'}">${b.badge}</span>
          </button>
        `).join('')}
      </div>
    </div>

    ${state.builderViewAll ? `
    <!-- Enemy Comp Counter Analyzer -->
    ${renderEnemyPanelHtml(plan)}

    <!-- Full Overview Mode: All 4 Stacked Card -> Item Layers -->
    <div class="panel-card draft-card">
      <div class="block-head">
        <div>
          <h2 class="block-title">◈ 全览模式 · 一层层选卡与对应出装路线</h2>
          <p class="block-sub">觉得眼花？点右上角切回「一步步模式」，跟着游戏进度每次只看当前一屏！</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="compact-toggle-link active" id="btnToggleViewAll">← 返回一步步模式</button>
          <button class="action-btn primary" id="btnDealRandom" ${nextEmptyIdx === -1 ? 'disabled' : ''}>🎲 模拟发牌（第${nextEmptyIdx === -1 ? 4 : nextEmptyIdx + 1}轮）</button>
          <button class="action-btn" id="btnResetDraft">↺ 重置选卡</button>
        </div>
      </div>

      <div class="route-status-banner ${firstPicked ? 'locked' : ''}">
        <div>
          <div class="route-label">
            ${firstPicked
              ? `🔒 已锁定联动方向：${plan.matchedArch ? `${plan.matchedArch.emoji} ${plan.matchedArch.name}` : `${champ.name} · ${build.name}`}`
              : '⚡ 还没选第 1 张卡：直接从【第 1 层】里点你拿到的卡，或点右上角「模拟发牌」'}
          </div>
          <div class="route-hint">
            ${firstPicked
              ? (plan.matchedArch ? plan.matchedArch.tagline : '系统已根据你选的卡实时重排后面几层与出装提示。')
              : '如果游戏里刷到列表外的冷门卡，点该层右上角的「+ 自选任意卡」即可。'}
          </div>
        </div>
        ${plan.itemPivot ? `<span class="meta-chip gold">同步出装 → ${plan.itemPivot.label}</span>` : ''}
      </div>

      <!-- Optional Random Deal Panel -->
      ${state.dealOffer ? `
        <div class="deal-sim-box" style="margin-top:0;margin-bottom:12px;">
          <div class="block-head" style="margin-bottom:6px;">
            <strong style="color:#7dd3fc;">🎲 模拟发牌 · 请为第 ${state.dealOffer.roundIdx + 1} 轮三选一（系统已为你标注联动评级）</strong>
            <button class="mini-toggle" id="btnRerollDeal">↻ 刷新一次发牌</button>
          </div>
          <div class="deal-cards-row">
            ${state.dealOffer.cards.map(cid => {
              const aug = AUGMENT_MAP[cid];
              const ev = evaluateDealCandidate(cid, plan, build);
              return `
                <button class="aug-card ${aug.tier}" data-deal-pick="${cid}">
                  <div class="aug-top">
                    <span class="aug-name">${aug.name}</span>
                    <span class="grade-badge ${ev.cls}">${ev.badge}</span>
                  </div>
                  <div class="aug-alias">${TIER_LABEL[aug.tier]} · ${aug.alias}</div>
                  <div class="aug-effect">${aug.effect}</div>
                  <div class="aug-reason">${ev.note}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      ${renderLayeredJourneyHtml(champ, build, plan, nextEmptyIdx)}

      ${plan.avoids.length ? `
        <div class="avoid-strip">
          <div class="avoid-title">⚠ 避坑红牌：当前局面千万别拿这些卡（防止冲突废卡）</div>
          <div class="avoid-list">
            ${plan.avoids.map(a => `
              <span class="avoid-pill" title="${a.reason}"><strong>${a.aug.name}</strong>：${a.reason}</span>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
    ` : renderStepWizardHtml(champ, build, plan)}

    <!-- Full Recommended Item Build (only shown in Full Overview mode to avoid clutter) -->
    ${state.builderViewAll ? `<div class="panel-card">` : `<div class="panel-card" hidden>`}
      <div class="block-head">
        <div>
          <h2 class="block-title">⛨ 推荐出装路线 · ${build.name}</h2>
          <p class="block-sub">技能加点：<strong>${build.skillOrder}</strong></p>
        </div>
      </div>

      ${build.thresholdNote ? `
        <div class="threshold-box">
          <div class="threshold-head">
            <strong>🎯 成型条件 / 急速阈值</strong>
            ${build.sourceCredit ? `<span class="source-tag">来源：${build.sourceCredit}</span>` : ''}
          </div>
          <div class="threshold-text">${build.thresholdNote}</div>
        </div>
      ` : ''}

      ${plan.itemPivot ? `
        <div class="pivot-alert">
          <strong>🔄 出装联动提醒（因第1轮已选【${AUGMENT_MAP[state.pickedRounds[0]].name}】）：</strong>
          推荐倾向 <strong>${plan.itemPivot.label}</strong> —— ${plan.itemPivot.tip}
        </div>
      ` : ''}

      ${build.variantBuilds?.length ? `
        <div class="variants-block">
          <div class="item-group-title" style="color:var(--gold-bright);margin-bottom:8px;">🔀 联动分支完整六神装（按你实际抽到的搭档卡对号入座）</div>
          <div class="variants-list">
            ${build.variantBuilds.map(vb => {
              const matched = vb.triggerId && state.pickedRounds.includes(vb.triggerId);
              return `
                <div class="variant-row ${matched ? 'matched' : ''}">
                  <div class="variant-label">${matched ? '✅ ' : ''}${vb.label}</div>
                  <div class="item-icons-row">${vb.items.map(itemChipHtml).join('')}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div class="items-rows">
        <div class="item-group">
          <div class="item-group-title">出门装备（引导发牌）</div>
          <div class="item-icons-row">${build.startItems.map(itemChipHtml).join('')}</div>
        </div>
        <div class="item-group" style="grid-column: span 2;">
          <div class="item-group-title">核心三件套（优先合成）</div>
          <div class="item-icons-row">${build.coreItems.map(itemChipHtml).join('')}</div>
        </div>
        <div class="item-group">
          <div class="item-group-title">推荐鞋子</div>
          <div class="item-icons-row">${itemChipHtml(build.boots)}</div>
        </div>
        <div class="item-group" style="grid-column: span 2;">
          <div class="item-group-title">后续补强 / 变阵装备</div>
          <div class="item-icons-row">${build.luxuryItems.map(itemChipHtml).join('')}</div>
        </div>
      </div>

      <div class="tips-row">
        <div class="tip-box"><strong>✔ 核心玩法：</strong>${build.tips}</div>
        <div class="tip-box warn"><strong>⚠ 避坑提示：</strong>${build.trapNote}</div>
      </div>
    </div>
  `;

  // Bind builder events
  container.querySelector('#btnToggleFav').addEventListener('click', () => {
    if (state.favs.has(champ.id)) {
      state.favs.delete(champ.id);
      toast(`已取消收藏 ${champ.name}`);
    } else {
      state.favs.add(champ.id);
      toast(`已收藏 ${champ.name} ★`);
    }
    saveFavs(state.favs);
    renderHeroList();
    renderBuilderMain();
  });

  container.querySelector('#btnCopyPlan').addEventListener('click', () => {
    const pickedNames = state.pickedRounds.map((id, i) => `R${i + 1}:${id ? AUGMENT_MAP[id].name : '待选'}`).join(' / ');
    const recNames = plan.recommendations.slice(0, 4).map(r => r.aug.name).join('、');
    const coreNames = build.coreItems.map(id => ITEMS[id]?.name).filter(Boolean).join(' → ');
    const enemyNames = (plan.enemyChamps || []).map(e => e.name).join('、');
    const txt = `【海克斯配卡站】${champ.name} · ${build.name}${enemyNames ? `\n对面：${enemyNames}` : ''}\n已选：${pickedNames}\n后续推荐：${recNames}\n核心出装：${coreNames}（${ITEMS[build.boots]?.name || ''}）`;
    navigator.clipboard?.writeText(txt).then(() => toast('已复制配卡方案，快去分享给队友！')).catch(() => toast(txt.slice(0, 42) + '…'));
  });

  container.querySelectorAll('.build-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedBuildIdx = Number(btn.dataset.bidx);
      state.pickedRounds = [null, null, null, null];
      state.dealOffer = null;
      state.wizardStep = state.enemyIds.length ? 1 : 0;
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-wiz-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.wizardStep = Number(btn.dataset.wizGoto);
      state.dealOffer = null;
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-wiz-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.wizPick;
      const idx = Number(btn.dataset.wizIdx);
      state.pickedRounds[idx] = id;
      state.dealOffer = null;
      state.wizardStep = Math.min(5, idx + 2);
      toast(`已选【${AUGMENT_MAP[id].name}】，已为你进入${idx === 3 ? '本局成型总览' : `下一步（第 ${idx + 2} 张卡）`}！`);
      renderBuilderMain();
    });
  });

  const btnToggleView = container.querySelector('#btnToggleViewAll');
  if (btnToggleView) {
    btnToggleView.addEventListener('click', () => {
      state.builderViewAll = !state.builderViewAll;
      renderBuilderMain();
    });
  }

  const enemyInput = container.querySelector('#enemySearchInput');
  if (enemyInput) {
    enemyInput.addEventListener('input', (e) => {
      state.enemyQuery = e.target.value;
      const pos = e.target.selectionStart || state.enemyQuery.length;
      renderBuilderMain();
      const next = document.getElementById('enemySearchInput');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch { /* ignore */ }
      }
    });
    enemyInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        const q = (enemyInput.value || '').trim().toLowerCase();
        if (!q) return;
        const enemySet = new Set(state.enemyIds);
        const match = CHAMPIONS.find(c => !enemySet.has(c.id) && [c.name, c.title, c.id, ...(c.aliases || [])].join(' ').toLowerCase().includes(q));
        if (match && state.enemyIds.length < 5) {
          e.preventDefault();
          state.enemyIds.push(match.id);
          state.enemyQuery = '';
          toast(`已加入对面【${match.name}】，已自动计算应对出装与操作！`);
          renderBuilderMain();
        }
      }
    });
  }

  container.querySelectorAll('[data-add-enemy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const eid = btn.dataset.addEnemy;
      if (state.enemyIds.length < 5 && !state.enemyIds.includes(eid)) {
        state.enemyIds.push(eid);
        toast(`已加入对面【${CHAMP_MAP[eid]?.name || eid}】，已自动计算应对出装与操作！`);
      }
      state.enemyQuery = '';
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-remove-enemy]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.enemyIds = state.enemyIds.filter(id => id !== btn.dataset.removeEnemy);
      renderBuilderMain();
    });
  });

  const btnClearEnemies = container.querySelector('#btnClearEnemies');
  if (btnClearEnemies) {
    btnClearEnemies.addEventListener('click', () => {
      state.enemyIds = [];
      state.enemyQuery = '';
      toast('已清空对面阵容');
      renderBuilderMain();
    });
  }

  container.querySelectorAll('[data-layer-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.layerPick;
      const idx = Number(btn.dataset.layerIdx);
      state.pickedRounds[idx] = id;
      state.dealOffer = null;
      toast(`第 ${idx + 1} 层已选【${AUGMENT_MAP[id].name}】，下方后续层已同步更新！`);
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-quick-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.quickPick;
      const targetIdx = state.pickedRounds.findIndex(x => !x);
      if (targetIdx === -1) {
        toast('4 轮强化已选满，如需重选请点右上角「重置选卡」');
        return;
      }
      state.pickedRounds[targetIdx] = id;
      state.dealOffer = null;
      toast(`第 ${targetIdx + 1} 轮已选【${AUGMENT_MAP[id].name}】，已为你锁定后续搭配！`);
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-clear-idx]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.clearIdx);
      state.pickedRounds[idx] = null;
      state.dealOffer = null;
      renderBuilderMain();
    });
  });

  container.querySelectorAll('[data-open-picker]').forEach(btn => {
    btn.addEventListener('click', () => {
      openCardPickerModal(Number(btn.dataset.openPicker));
    });
  });

  const btnReset = container.querySelector('#btnResetDraft');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      state.pickedRounds = [null, null, null, null];
      state.dealOffer = null;
      state.wizardStep = state.enemyIds.length ? 1 : 0;
      toast('已重置本局选卡');
      renderBuilderMain();
    });
  }

  const btnDeal = container.querySelector('#btnDealRandom');
  if (btnDeal) {
    btnDeal.addEventListener('click', () => {
      const idx = state.pickedRounds.findIndex(x => !x);
      if (idx === -1) return;
      triggerRandomDeal(idx);
    });
  }

  const btnReroll = container.querySelector('#btnRerollDeal');
  if (btnReroll) {
    btnReroll.addEventListener('click', () => triggerRandomDeal(state.dealOffer.roundIdx));
  }

  container.querySelectorAll('[data-deal-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.dealPick;
      const idx = state.dealOffer.roundIdx;
      state.pickedRounds[idx] = id;
      state.dealOffer = null;
      state.wizardStep = Math.min(5, idx + 2);
      toast(`第 ${idx + 1} 轮选定【${AUGMENT_MAP[id].name}】！`);
      renderBuilderMain();
    });
  });
}

function triggerRandomDeal(roundIdx) {
  const champ = getSelectedChamp();
  const build = getSelectedBuild(champ);
  const pickedSet = new Set(state.pickedRounds.filter(Boolean));
  // Realistic pool: pick 1 rarity (weighted by round) so it feels like the real game
  const r = Math.random();
  let poolTier = 'gold';
  if (roundIdx === 0) poolTier = r < 0.35 ? 'prismatic' : r < 0.72 ? 'gold' : 'silver';
  else if (roundIdx === 1) poolTier = r < 0.30 ? 'prismatic' : r < 0.72 ? 'gold' : 'silver';
  else poolTier = r < 0.42 ? 'prismatic' : r < 0.80 ? 'gold' : 'silver';

  let candidates = AUGMENTS.filter(a => a.tier === poolTier && !pickedSet.has(a.id));
  if (candidates.length < 3) candidates = AUGMENTS.filter(a => !pickedSet.has(a.id));

  // Slight bias toward champ-relevant + 1 random surprise card so it's fun and instructive
  const preferred = candidates.filter(a =>
    build.bestStarterIds?.includes(a.id) || a.bestChamps?.includes(champ.id)
  );
  const offer = new Set();
  if (preferred.length) {
    offer.add(preferred[Math.floor(Math.random() * preferred.length)].id);
  }
  while (offer.size < 3 && offer.size < candidates.length) {
    offer.add(candidates[Math.floor(Math.random() * candidates.length)].id);
  }
  state.dealOffer = { roundIdx, cards: [...offer] };
  renderBuilderMain();
}

// ==================== Modal: Manual Card Picker ====================
function openCardPickerModal(roundIdx) {
  state.pickerRoundIdx = roundIdx;
  state.modalSearch = '';
  state.modalTier = 'all';
  document.getElementById('modalCardSearch').value = '';
  document.getElementById('pickerModalTitle').textContent = `选择第 ${roundIdx + 1} 轮拿到的强化卡`;
  document.getElementById('cardPickerModal').hidden = false;
  renderModalCardGrid();
  setTimeout(() => document.getElementById('modalCardSearch').focus(), 60);
}

function renderModalCardGrid() {
  const champ = getSelectedChamp();
  const build = getSelectedBuild(champ);
  const plan = computeSynergyPlan(champ, build, state.pickedRounds);
  const q = state.modalSearch.trim().toLowerCase();

  const filtered = AUGMENTS.filter(a => {
    if (state.modalTier !== 'all' && a.tier !== state.modalTier) return false;
    if (!q) return true;
    return [a.name, a.alias, a.en, a.effect, ...(a.tags || [])].join(' ').toLowerCase().includes(q);
  });

  const grid = document.getElementById('modalCardGrid');
  grid.innerHTML = filtered.map(a => {
    const ev = evaluateDealCandidate(a.id, plan, build);
    return `
      <button class="aug-card ${a.tier}" data-modal-pick="${a.id}">
        <div class="aug-top">
          <span class="aug-name">${a.name}</span>
          <span class="grade-badge ${ev.cls}">${ev.badge}</span>
        </div>
        <div class="aug-alias">${TIER_LABEL[a.tier]} · ${a.alias}</div>
        <div class="aug-effect">${a.effect}</div>
      </button>
    `;
  }).join('') || `<div class="empty-state">没有找到匹配的强化卡</div>`;

  grid.querySelectorAll('[data-modal-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modalPick;
      state.pickedRounds[state.pickerRoundIdx] = id;
      state.dealOffer = null;
      if (!state.builderViewAll) state.wizardStep = Math.min(5, state.pickerRoundIdx + 2);
      document.getElementById('cardPickerModal').hidden = true;
      toast(`第 ${state.pickerRoundIdx + 1} 轮已选【${AUGMENT_MAP[id].name}】`);
      renderBuilderMain();
    });
  });
}

// ==================== Render: Tab 2 (First-Card Tree) ====================
function renderTreeTab() {
  // Archetype strip
  const archStrip = document.getElementById('archetypeStrip');
  archStrip.innerHTML = COMBO_ARCHETYPES.map(ar => `
    <button class="arch-card ${state.treeArchId === ar.id ? 'active' : ''}" data-arch="${ar.id}">
      <div class="arch-title"><span>${ar.emoji}</span><span>${ar.name}</span></div>
      <div class="arch-sub">${ar.tagline}</div>
    </button>
  `).join('');

  archStrip.querySelectorAll('.arch-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const ar = COMBO_ARCHETYPES.find(x => x.id === btn.dataset.arch);
      if (!ar) return;
      state.treeArchId = ar.id;
      state.treeCardId = ar.triggerIds[0];
      renderTreeTab();
    });
  });

  // Card picker pills
  const q = state.treeSearch.trim().toLowerCase();
  const filtered = AUGMENTS.filter(a => {
    if (state.treeTier !== 'all' && a.tier !== state.treeTier) return false;
    if (!q) return true;
    return [a.name, a.alias, a.en, a.effect, ...(a.tags || [])].join(' ').toLowerCase().includes(q);
  });

  const picker = document.getElementById('treeCardPicker');
  picker.innerHTML = filtered.map(a => `
    <button class="pick-pill ${a.tier} ${state.treeCardId === a.id ? 'active' : ''}" data-pick-tree="${a.id}">
      ${a.name}
    </button>
  `).join('') || `<span style="color:var(--text-muted);font-size:12px;">没有匹配的强化卡</span>`;

  picker.querySelectorAll('.pick-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.treeCardId = btn.dataset.pickTree;
      state.treeArchId = null;
      renderTreeTab();
    });
  });

  // Selected card branching tree
  const aug = AUGMENT_MAP[state.treeCardId] || AUGMENTS[0];
  const resEl = document.getElementById('treeResult');
  const fitChamps = (aug.bestChamps || []).map(id => CHAMP_MAP[id]).filter(Boolean);

  resEl.innerHTML = `
    <div class="tree-flow-grid">
      <!-- Column 1: Picked Card -->
      <div class="flow-col">
        <div class="flow-col-title">① 你刚选的第 1 张卡</div>
        <div class="aug-card ${aug.tier}" style="cursor:default;">
          <div class="aug-top">
            <span class="aug-name" style="font-size:16px;">${aug.name}</span>
            <span class="rarity-pill ${aug.tier}">${TIER_LABEL[aug.tier]}</span>
          </div>
          <div class="aug-alias">${aug.alias} · ${aug.en}</div>
          <div class="aug-effect">${aug.effect}</div>
          <div class="aug-reason">${aug.synergyNote}</div>
          <div class="aug-tags">${(aug.tags || []).map(t => `<span class="aug-tag">${t}</span>`).join('')}</div>
        </div>
        ${aug.itemPivot ? `
          <div style="margin-top:12px;">
            <div class="flow-col-title" style="margin-bottom:8px;">🔄 同步转向出装：${aug.itemPivot.label}</div>
            <div class="item-icons-row" style="margin-bottom:8px;">
              ${aug.itemPivot.items.map(itemChipHtml).join('')}
            </div>
            <div style="font-size:12px;color:var(--text-dim);">${aug.itemPivot.tip}</div>
          </div>
        ` : ''}
      </div>

      <!-- Column 2: Follow-up Synergy Cards -->
      <div class="flow-col">
        <div class="flow-col-title">② 后续第 2 / 3 / 4 轮必抓搭配卡（点击可继续向下推演）</div>
        <div class="followup-grid" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));">
          ${(aug.followUps || []).map(fu => {
            const target = AUGMENT_MAP[fu.id];
            if (!target) return '';
            return `
              <button class="aug-card ${target.tier}" data-jump-tree="${target.id}">
                <div class="aug-top">
                  <span class="aug-name">${target.name}</span>
                  <span class="grade-badge ${fu.grade}">${fu.grade}级联动</span>
                </div>
                <div class="aug-alias">${TIER_LABEL[target.tier]} · ${target.alias}</div>
                <div class="aug-effect">${target.effect}</div>
                <div class="aug-reason">${fu.reason}</div>
              </button>
            `;
          }).join('') || `<div class="empty-state">该卡为万金油独立卡，按英雄主线自由补强即可。</div>`}
        </div>
      </div>

      <!-- Column 3: Avoid + Best Champions -->
      <div class="flow-col">
        <div class="flow-col-title" style="color:#fda4af;">③ 避坑警告（不要搭这些卡）</div>
        ${(aug.antiSynergies || []).length
          ? aug.antiSynergies.map(an => {
              const bad = AUGMENT_MAP[an.id];
              return `<div class="avoid-pill" style="display:block;margin-bottom:8px;"><strong>× ${bad ? bad.name : an.id}</strong>：${an.reason}</div>`;
            }).join('')
          : `<div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">没有绝对致命冲突卡，注意保持物理/法术/坦克路线一致即可。</div>`
        }

        <div class="flow-col-title" style="margin-top:16px;">④ 最契合此卡的英雄（点进去配卡）</div>
        <div class="flow-champ-grid">
          ${fitChamps.map(c => `
            <button class="mini-champ-btn" data-goto-champ="${c.id}" data-preload-aug="${aug.id}">
              ${champImgHtml(c, '')}
              <span>${c.name}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  resEl.querySelectorAll('[data-jump-tree]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.treeCardId = btn.dataset.jumpTree;
      state.treeArchId = null;
      renderTreeTab();
    });
  });

  resEl.querySelectorAll('[data-goto-champ]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedChampId = btn.dataset.gotoChamp;
      const champ = getSelectedChamp();
      const augId = btn.dataset.preloadAug;
      // Pick the build that includes this aug if possible
      const bIdx = champ.builds.findIndex(b => b.bestStarterIds?.includes(augId));
      state.selectedBuildIdx = bIdx >= 0 ? bIdx : 0;
      state.pickedRounds = [augId, null, null, null];
      state.dealOffer = null;
      renderHeroList();
      switchTab('builder');
      toast(`已带入【${AUGMENT_MAP[augId].name}】并打开 ${champ.name}！`);
    });
  });
}

// ==================== Render: Tab 3 (Fun & Poke Hub) ====================
function renderFunTab() {
  const entries = [];
  for (const c of CHAMPIONS) {
    c.builds.forEach((b, bIdx) => {
      if (!b.isFun) return;
      let cat = 'poke';
      if (c.role === 'tank') cat = 'tank';
      else if (c.role === 'support') cat = 'support';
      else if (c.role === 'fighter' || c.role === 'adc' && !b.name.includes('AP') && !b.name.includes('穿甲')) cat = 'burst';
      if (c.id === 'Gangplank' && b.id === 'gp_barrel') cat = 'burst';
      if (c.id === 'Maokai' && b.id === 'maokai_ap') cat = 'poke';
      if (state.funFilter !== 'all' && state.funFilter !== cat) return;
      entries.push({ champ: c, build: b, bIdx, cat });
    });
  }

  entries.sort((a, b) => (b.champ.funScore + b.champ.tiltScore) - (a.champ.funScore + a.champ.tiltScore));

  const grid = document.getElementById('funGrid');
  grid.innerHTML = entries.map(({ champ, build, bIdx }) => `
    <div class="fun-card" data-fun-champ="${champ.id}" data-fun-bidx="${bIdx}">
      <div class="fun-head">
        ${champImgHtml(champ, '')}
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong style="font-size:15px;">${champ.name} · ${build.name}</strong>
          </div>
          <div style="margin-top:4px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="build-badge">${build.badge}</span>
            ${opggBadgeHtml(champ, false)}
          </div>
        </div>
      </div>
      <div class="fun-scores">
        <span>爽感 <strong>${'★'.repeat(champ.funScore)}</strong></span>
        <span>折磨指数 <strong>${'★'.repeat(champ.tiltScore)}</strong></span>
      </div>
      <div style="font-size:12.5px;color:var(--text-dim);">${build.tips}</div>
      <div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:5px;">起手核心海克斯：</div>
        <div class="fun-aug-pills">
          ${(build.bestStarterIds || []).slice(0, 4).map(id => {
            const a = AUGMENT_MAP[id];
            return a ? `<span class="rarity-pill ${a.tier}">${a.name}</span>` : '';
          }).join('')}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;border-top:1px solid var(--border-subtle);">
        <div class="fun-items-mini">
          ${build.coreItems.map(id => {
            const it = ITEMS[id];
            return `<img src="${getItemIconUrl(id)}" alt="${it?.name || ''}" title="${it?.name || ''}" onerror="window.__hexFallback(this,'item','${(it?.name || '').replace(/'/g, '')}','${it?.cat || 'AP'}')" />`;
          }).join('')}
        </div>
        <span style="font-size:12px;color:var(--gold-bright);font-weight:700;">进入配卡 →</span>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.fun-card').forEach(card => {
    card.addEventListener('click', () => {
      state.selectedChampId = card.dataset.funChamp;
      state.selectedBuildIdx = Number(card.dataset.funBidx);
      state.pickedRounds = [null, null, null, null];
      state.dealOffer = null;
      renderHeroList();
      switchTab('builder');
    });
  });
}

// ==================== Render: Tab 4 (Codex) ====================
function renderCodexTab() {
  const allTags = [...new Set(AUGMENTS.flatMap(a => a.tags || []))];
  const tagsEl = document.getElementById('codexTags');
  tagsEl.innerHTML = `<button class="role-pill ${state.codexTag === 'all' ? 'active' : ''}" data-ctag="all">全部标签</button>` +
    allTags.map(t => `<button class="role-pill ${state.codexTag === t ? 'active' : ''}" data-ctag="${t}">${t}</button>`).join('');
  tagsEl.querySelectorAll('.role-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.codexTag = btn.dataset.ctag;
      renderCodexTab();
    });
  });

  const q = state.codexSearch.trim().toLowerCase();
  const list = AUGMENTS.filter(a => {
    if (state.codexTier !== 'all' && a.tier !== state.codexTier) return false;
    if (state.codexTag !== 'all' && !(a.tags || []).includes(state.codexTag)) return false;
    if (!q) return true;
    return [a.name, a.alias, a.en, a.effect, a.synergyNote, ...(a.tags || [])].join(' ').toLowerCase().includes(q);
  });

  const grid = document.getElementById('codexGrid');
  grid.innerHTML = list.map(a => `
    <button class="aug-card ${a.tier}" data-codex-card="${a.id}">
      <div class="aug-top">
        <span class="aug-name">${a.name}</span>
        <span class="rarity-pill ${a.tier}">${TIER_LABEL[a.tier]}</span>
      </div>
      <div class="aug-alias">${a.alias} · ${a.en}</div>
      <div class="aug-effect">${a.effect}</div>
      <div class="aug-tags">${(a.tags || []).map(t => `<span class="aug-tag">${t}</span>`).join('')}</div>
      <div style="font-size:11px;color:#7dd3fc;margin-top:4px;">点击查看「先选它之后怎么配」→</div>
    </button>
  `).join('') || `<div class="empty-state" style="grid-column:1/-1;">没有找到匹配的强化卡</div>`;

  grid.querySelectorAll('[data-codex-card]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.treeCardId = btn.dataset.codexCard;
      state.treeArchId = null;
      switchTab('tree');
    });
  });
}

// ==================== Patch Modal ====================
function renderPatchModal() {
  document.getElementById('patchModalSub').textContent = `当前汇总基准：${PATCH_META.versionLabel}（更新 ${PATCH_META.updatedAt}）`;
  document.getElementById('patchModalBody').innerHTML = `
    ${PATCH_META.patchNotes.map(n => `
      <div class="patch-note-item">
        <h4>${n.title}</h4>
        <p>${n.text}</p>
      </div>
    `).join('')}
    <div class="patch-note-item">
      <h4>实时胜率查询推荐渠道</h4>
      <div class="ext-links-grid" style="margin-top:8px;">
        ${PATCH_META.externalSources.map(s => `
          <a class="ext-link-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
            <strong>${s.name}</strong>
            <span>${s.tag} ↗</span>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

// ==================== Bind Global Controls ====================
function init() {
  // Nav tabs
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.getElementById('brandHome').addEventListener('click', () => switchTab('builder'));

  // Hero search & favorites
  const heroSearch = document.getElementById('heroSearch');
  const clearHero = document.getElementById('clearHeroSearch');
  heroSearch.addEventListener('input', () => {
    state.heroSearch = heroSearch.value;
    clearHero.hidden = !state.heroSearch;
    renderHeroList();
  });
  clearHero.addEventListener('click', () => {
    state.heroSearch = '';
    heroSearch.value = '';
    clearHero.hidden = true;
    renderHeroList();
  });

  const favOnlyBtn = document.getElementById('favOnlyBtn');
  favOnlyBtn.addEventListener('click', () => {
    state.favOnly = !state.favOnly;
    favOnlyBtn.classList.toggle('active', state.favOnly);
    favOnlyBtn.textContent = state.favOnly ? '★ 已收藏' : '☆ 收藏';
    renderHeroList();
  });

  const sortToggleBtn = document.getElementById('sortToggleBtn');
  sortToggleBtn.addEventListener('click', () => {
    state.sortMode = state.sortMode === 'fun' ? 'opgg' : 'fun';
    sortToggleBtn.classList.toggle('active', state.sortMode === 'opgg');
    sortToggleBtn.textContent = state.sortMode === 'opgg' ? '⇅ OP.GG排名' : '⇅ 爽玩优先';
    renderHeroList();
  });

  // Tree search & tier filters
  document.getElementById('treeCardSearch').addEventListener('input', (e) => {
    state.treeSearch = e.target.value;
    renderTreeTab();
  });
  document.querySelectorAll('#treeTierFilter .tier-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.treeTier = btn.dataset.tier;
      document.querySelectorAll('#treeTierFilter .tier-chip').forEach(b => b.classList.toggle('active', b === btn));
      renderTreeTab();
    });
  });

  // Fun filters
  document.querySelectorAll('#funFilterGroup .tier-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.funFilter = btn.dataset.filter;
      document.querySelectorAll('#funFilterGroup .tier-chip').forEach(b => b.classList.toggle('active', b === btn));
      renderFunTab();
    });
  });

  // Codex search & tier
  document.getElementById('codexSearch').addEventListener('input', (e) => {
    state.codexSearch = e.target.value;
    renderCodexTab();
  });
  document.querySelectorAll('#codexTierFilter .tier-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.codexTier = btn.dataset.tier;
      document.querySelectorAll('#codexTierFilter .tier-chip').forEach(b => b.classList.toggle('active', b === btn));
      renderCodexTab();
    });
  });

  // Card picker modal
  document.getElementById('closeCardPicker').addEventListener('click', () => {
    document.getElementById('cardPickerModal').hidden = true;
  });
  document.getElementById('cardPickerModal').addEventListener('click', (e) => {
    if (e.target.id === 'cardPickerModal') e.target.hidden = true;
  });
  document.getElementById('modalCardSearch').addEventListener('input', (e) => {
    state.modalSearch = e.target.value;
    renderModalCardGrid();
  });
  document.querySelectorAll('#modalTierFilter .tier-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.modalTier = btn.dataset.tier;
      document.querySelectorAll('#modalTierFilter .tier-chip').forEach(b => b.classList.toggle('active', b === btn));
      renderModalCardGrid();
    });
  });

  // Patch modal
  renderPatchModal();
  document.getElementById('btnPatchInfo').addEventListener('click', () => {
    document.getElementById('patchModal').hidden = false;
  });
  document.getElementById('closePatchModal').addEventListener('click', () => {
    document.getElementById('patchModal').hidden = true;
  });
  document.getElementById('patchModal').addEventListener('click', (e) => {
    if (e.target.id === 'patchModal') e.target.hidden = true;
  });

  // Escape closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('cardPickerModal').hidden = true;
      document.getElementById('patchModal').hidden = true;
    }
  });

  // Initial render
  renderRoleFilters();
  renderHeroList();
  renderBuilderMain();

  // Live DDragon icon version sync
  onVersionLoaded((v) => {
    document.getElementById('ddragonStatus').textContent = `Riot 官方图标已同步：${v}`;
    renderHeroList();
    if (state.tab === 'builder') renderBuilderMain();
    if (state.tab === 'tree') renderTreeTab();
    if (state.tab === 'fun') renderFunTab();
  });
  initDDragonVersion().then((v) => {
    const el = document.getElementById('ddragonStatus');
    if (el && el.textContent.includes('初始化')) {
      el.textContent = `离线/本地兜底模式（图标基准 ${v}，联网可自动加载官方头像）`;
    }
  });
}

init();

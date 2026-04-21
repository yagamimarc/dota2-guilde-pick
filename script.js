// DOTA2 英雄选择辅助工具

const OPENDOTA_API = {
  baseUrl: "https://api.opendota.com/api"
};

// ===== 英雄数据 (完整列表) =====

// Hero ID to Chinese name mapping
const heroIdToName = {
  1: "敌法师", 2: "斧王", 3: "祸乱之源", 4: "血魔", 5: "水晶室女",
  6: "卓尔游侠", 7: "撼地者", 8: "主宰", 9: "米拉娜", 10: "变体精灵",
  11: "沉默术士", 12: "冥魂大帝", 13: "幻影刺客", 14: "牛头人酋长", 15: "炼金术士",
  16: "巨魔战将", 17: "拉比克", 18: "死亡先知", 19: "力丸", 20: "剧毒术士",
  21: "育母蜘蛛", 22: "复仇之魂", 23: "编织者", 24: "魅惑魔女", 25: "暗夜魔王",
  26: "狼人", 27: "美杜莎", 28: "先知", 29: "娜迦海妖", 30: "龙骑士",
  31: "混沌骑士", 32: "潮汐猎人", 33: "幻影长矛手", 34: "帕吉", 35: "巫妖",
  36: "莱恩", 37: "石鳞剑士", 38: "斯温", 39: "天穹守望者", 40: "马格纳斯",
  41: "剃刀", 42: "小小", 43: "巫医", 44: "风行者", 45: "先知",
  46: "沙王", 47: "风暴之灵", 48: "全能骑士", 49: "发条技师", 50: "光之守卫",
  51: "暗影萨满", 52: "斯拉达", 53: "树精卫士", 54: "矮人狙击手", 55: "祈求者",
  56: "魔术师", 57: "黑鸟", 58: "术士", 59: "兽王", 60: "痛苦女王",
  61: "死亡先知", 62: "帕格纳", 63: "暗影恶魔", 64: "斯拉达", 65: "全能骑士",
  66: "神谕者", 67: "娜迦海妖", 68: "哈斯卡", 69: "陈", 70: "米拉娜",
  71: "圣堂刺客", 72: "矮人直升机", 73: "熊战士", 74: "血魔", 75: "食人魔魔法师",
  76: "裂魂人", 77: "酒仙", 78: "工程师", 79: "祈求者", 80: "兽",
  81: "蝙蝠骑士", 82: "双头龙", 83: "工程师", 84: "深渊巨兽", 85: "马格纳斯",
  86: "末日使者", 87: "噬魂鬼", 88: "育母蜘蛛", 89: "天穹守望者", 90: "恐怖利刃",
  91: "电魂", 92: "伐木机", 93: "虚空假面", 94: "天涯墨客", 95: "邪影芳灵",
  96: "灰烬之灵", 97: "大地之灵", 98: "石鳞剑士", 99: "司夜刺客", 100: "干扰者"
};

// 中文名到ID的反向映射
const heroNameToId = {};
for (const [id, name] of Object.entries(heroIdToName)) {
  heroNameToId[name] = parseInt(id);
}

// ===== 英雄按属性分类 =====
const strengthHeroes = ["斧王", "血魔", "撼地者", "祸乱之源", "冥魂大帝", "牛头人酋长", "炼金术士", "全能骑士", "暗夜魔王", "斯温", "潮汐猎人", "末日使者", "马格纳斯", "混沌骑士", "帕吉", "斯拉达", "狼人", "巨魔战将", "熊战士", "食人魔魔法师", "酒仙", "哈斯卡", "发条技师", "兽", "深渊巨兽", "亚巴顿", "Necrophos", "远古冰魄", "人马", "刚背兽", "伐木机"];
const agilityHeroes = ["敌法师", "卓尔游侠", "主宰", "米拉娜", "变体精灵", "幻影刺客", "幻影长矛手", "巨魔战将", "力丸", "育母蜘蛛", "编织者", "娜���海妖", "龙骑士", "复仇之魂", "克林克兹", "矮人狙击手", "圣堂刺客", "血魔", "幽鬼", "恐怖利刃", "美杜莎", "天涯墨客", "蚂蚁", "Slark", "电魂", "矮人直升机", "虚空假面"];
const intelligenceHeroes = ["水晶室女", "莱恩", "巫医", "巫妖", "双头龙", "暗影萨满", "光之守卫", "干扰者", "司夜刺客", "拉比克", "痛苦女王", "死亡先知", "帕格纳", "黑鸟", "祈求者", "风暴之灵", "灰烬之灵", "大地之灵", "先知", "谜团", "术士", "陈", "神谕者", "邪影芳灵", "天穹守望者", "兽王", "魔术师", "工程师"];
const universalHeroes = ["米拉娜", "邪影芳灵", "天涯墨客", "天穹守望者", "神谕者"];

// ===== 英雄位置分类 (1=1号位, 2=2号位, 3=3号位, 4=4号位, 5=5号位) =====
const heroPositions = {
  // 1号位 - 核心
  "敌法师": 1, "幽鬼": 1, "恐怖利刃": 1, "美杜莎": 1, "巨魔战将": 1, "幻影长矛手": 1, "变体精灵": 1, "主宰": 1, "卓尔游侠": 1, "娜迦海妖": 1,
  "噬魂鬼": 1, "龙骑士": 1, "混沌骑士": 1, "斯温": 1, "复仇之魂": 1, "炼金术士": 1, "狼人": 1, "育母蜘蛛": 1, "兽": 1, "矮人直升机": 1,
  "电魂": 1, "编织者": 1, "克林克兹": 1, "熊战士": 1, "虚空假面": 1, "天涯墨客": 1, "米拉娜": 1,
  // 2号位 - 中单
  "痛苦女王": 2, "风暴之灵": 2, "灰烬之灵": 2, "祈求者": 2, "石鳞剑士": 2, "死亡先知": 2, "黑鸟": 2, "拉比克": 2, "莉娜": 2, "影魔": 2,
  "剃刀": 2, "帕格纳": 2, "先知": 2, "宙斯": 2, "工程师": 2, "矮人狙击手": 2, "圣堂刺客": 2, "水人": 2, "蓝猫": 2, "火猫": 2,
  // 3号位 - 劣单
  "夜魔": 3, "潮汐猎人": 3, "末日使者": 3, "马格纳斯": 3, "斯拉达": 3, "撼地者": 3, "斧王": 3, "酒仙": 3, "哈斯卡": 3, "小小": 3,
  "发条技师": 3, "沙王": 3, "尸王": 3, "兽医": 3, "伐木机": 3, "蝙蝠骑士": 3, "刚背兽": 3, "的全能骑士": 3, "人马": 3, "刚背": 3,
  // 4号位 - 游走
  "光之守卫": 4, "邪影芳灵": 4, "天涯墨客": 4, "天穹守望者": 4, "干扰者": 4, "司夜刺客": 4, "暗影萨满": 4, "陈": 4, "兽王": 4, "复仇之魂": 4,
  "牛头人酋长": 4, "蝙蝠骑士": 4, "沙王": 4, "撼地者": 4, "米拉娜": 4, "食人魔魔法师": 4, "暗夜魔王": 4, "双头龙": 4, "先知": 4, "发条技师": 4,
  "拉比克": 4, "痛苦女王": 4, "莱恩": 4,
  // 5号位 - 辅助
  "全能骑士": 5, "水晶室女": 5, "巫医": 5, "巫妖": 5, "莱恩": 5, "双头龙": 5, "牛头人酋长": 5, "暗夜魔王": 5, "树精卫士": 5, "术士": 5,
  "光之守卫": 5, "远古冰魄": 5, "干扰者": 5, "神谕者": 5, "亚巴顿": 5, "戴泽": 5, "尸王": 5, "谜团": 5, "术士": 5
};

const allChineseHeroes = Object.values(heroIdToName);

let selectedPosition = "4";

let popularHeroesData = {
  "1": [
    { name: "噬魂鬼", nick: "小狗", tier: "T0", stats: "胜率：54.8%", desc: "百分比伤害+吸血" },
    { name: "冥魂大帝", nick: "骷髅王", tier: "T0", stats: "胜率：54.2%", desc: "重生容错" },
    { name: "恐怖利刃", nick: "TB", tier: "T0", stats: "胜率：53.4%", desc: "幻象加强" },
    { name: "敌法师", nick: "AM", tier: "T1", stats: "胜率：52.7%", desc: "抽蓝克制" },
    { name: "幽鬼", nick: "SPE", tier: "T1", stats: "胜率：55.25%", desc: "全球流" }
  ],
  "2": [
    { name: "痛苦女王", nick: "QOP", tier: "T0", stats: "胜率：53.8%", desc: "高机动+爆发" },
    { name: "灰烬之灵", nick: "火猫", tier: "T0", stats: "胜率：53.5%", desc: "先天加强" },
    { name: "石鳞剑士", nick: "滚滚", tier: "T0", stats: "胜率：53.2%", desc: "团战控制" },
    { name: "祈求者", nick: "卡尔", tier: "T1", stats: "胜率：52.1%", desc: "技能全面" },
    { name: "风暴之灵", nick: "蓝猫", tier: "T1", stats: "胜率：51.9%", desc: "切入后排" }
  ],
  "3": [
    { name: "夜魔", nick: "NS", tier: "T0", stats: "胜率：55.33%", desc: "夜晚压制" },
    { name: "潮汐猎人", nick: "TH", tier: "T0", stats: "胜率：55.1%", desc: "强驱散" },
    { name: "末日使者", nick: "Doom", tier: "T0", stats: "胜率：52.7%", desc: "禁技能" },
    { name: "玛尔斯", nick: "Mars", tier: "T1", stats: "胜率：52.3%", desc: "团战保护" },
    { name: "兽", nick: "PB", tier: "T1", stats: "胜率：52.0%", desc: "冲脸控制" }
  ],
  "4": [
    { name: "光之守卫", nick: "光法", tier: "T0", stats: "胜率+3.2%", desc: "移速提升" },
    { name: "邪影芳灵", nick: "花仙子", tier: "T1", stats: "胜率：51.8%", desc: "控制全能" },
    { name: "天涯墨客", nick: "墨客", tier: "T1", stats: "胜率：51.5%", desc: "幻象克制" }
  ],
  "5": [
    { name: "全能骑士", nick: "Omni", tier: "T0", stats: "重做后强势", desc: "魔免光环" },
    { name: "远古冰魄", nick: "冰魂", tier: "T1", stats: "胜率：51.7%", desc: "克制高回复" },
    { name: "水晶室女", nick: "冰女", tier: "T1", stats: "胜率：51.2%", desc: "减速控制" }
  ]
};

// DOM 元素
let heroGrid, counterList, heroDetail, popularContent;
let itemNameMap = {};

async function fetchHeroMatchups(heroId) {
  try {
    const response = await fetch(`${OPENDOTA_API.baseUrl}/heroes/${heroId}/matchups`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.filter(m => m.games_played >= 30)
      .sort((a, b) => (b.wins / b.games_played) - (a.wins / a.games_played))
      .slice(0, 10);
  } catch (e) {
    console.error('获取matchups失败:', e);
    return null;
  }
}

async function fetchHeroItems(heroId) {
  try {
    console.log('请求物品数据, heroId:', heroId);
    const response = await fetch(`${OPENDOTA_API.baseUrl}/heroes/${heroId}/itemPopularity`);
    console.log('响应状态:', response.status);
    if (!response.ok) return null;
    const data = await response.json();
    console.log('物品数据:', data);
    return data;
  } catch (e) {
    console.error('获取items失败:', e);
    return null;
  }
}

async function fetchItemNames() {
  try {
    const response = await fetch(`${OPENDOTA_API.baseUrl}/constants/items`);
    if (!response.ok) return {};
    const data = await response.json();
    const itemMap = {};
    for (const [id, item] of Object.entries(data)) {
      itemMap[id] = item.dname || item.name;
    }
    console.log('物品名称映射:', Object.keys(itemMap).length);
    return itemMap;
  } catch (e) {
    console.error('获取物品名称失败:', e);
    return {};
  }
}

function getHeroChineseName(openDotaId) {
  return heroIdToName[openDotaId] || `英雄${openDotaId}`;
}

function getPositionHeroes(pos) {
  return allChineseHeroes.filter(name => heroPositions[name] === pos);
}

function init() {
  console.log('初始化...');
  
  heroGrid = document.getElementById('heroGrid');
  counterList = document.getElementById('counterList');
  heroDetail = document.getElementById('heroDetail');
  popularContent = document.getElementById('popularContent');
  
  if (!heroGrid || !popularContent) {
    console.error('DOM元素未找到');
    return;
  }
  
  initPositionButtons();
  initCategoryTabs();
  initPositionFilters();
  initPopularTabs();
  initSearch();
  
  fetchItemNames().then(names => {
    itemNameMap = names;
  });
  
  renderHeroGrid();
  renderPopularHeroes(selectedPosition);
  
  console.log('初始化完成');
}

function initPositionButtons() {
  document.querySelectorAll('.position-button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.position-button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPosition = btn.dataset.position;
      renderPopularHeroes(selectedPosition);
    });
  });
}

function initCategoryTabs() {
  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderHeroGrid();
    });
  });
}

function initPositionFilters() {
  document.querySelectorAll('.position-filter').forEach(f => {
    f.addEventListener('click', () => {
      document.querySelectorAll('.position-filter').forEach(p => p.classList.remove('active'));
      f.classList.add('active');
      renderHeroGrid();
    });
  });
}

function initPopularTabs() {
  document.querySelectorAll('.popular-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.popular-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedPosition = tab.dataset.position;
      renderPopularHeroes(selectedPosition);
    });
  });
  
  document.getElementById('refreshPopularBtn')?.addEventListener('click', () => {
    renderPopularHeroes(selectedPosition);
  });
}

function initSearch() {
  const searchInput = document.getElementById('heroSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderHeroGrid(e.target.value);
    });
  }
}

function getActiveCategory() {
  return document.querySelector('.category-tab.active')?.dataset.category || 'strength';
}

function getActivePositionFilter() {
  return document.querySelector('.position-filter.active')?.dataset.position || 'all';
}

function getHeroesByAttribute(attr) {
  if (attr === 'strength') return strengthHeroes;
  if (attr === 'agility') return agilityHeroes;
  if (attr === 'intelligence') return intelligenceHeroes;
  if (attr === 'universal') return universalHeroes;
  return [];
}

function renderHeroGrid(search = '') {
  if (!heroGrid) return;
  heroGrid.innerHTML = '';
  
  const category = getActiveCategory();
  const posFilter = getActivePositionFilter();
  
  let categoryHeroes = getHeroesByAttribute(category);
  
  if (search) {
    categoryHeroes = categoryHeroes.filter(name => 
      name.toLowerCase().includes(search.toLowerCase()) || name.includes(search)
    );
  }
  
  categoryHeroes.forEach(name => {
    const card = document.createElement('div');
    card.className = 'hero-card';
    card.innerHTML = `
      <div class="hero-avatar">
        <span class="hero-avatar-placeholder">${name.charAt(0)}</span>
      </div>
      <div class="hero-name">${name}</div>
    `;
    card.addEventListener('click', () => selectEnemyHero(name));
    heroGrid.appendChild(card);
  });
}

function selectEnemyHero(hero) {
  console.log('选择敌方英雄:', hero);
  
  document.getElementById('selectedEnemy').textContent = hero;
  document.getElementById('enemySelected').style.display = 'block';
  document.getElementById('counterResults').style.display = 'block';
  
  const heroId = heroNameToId[hero];
  if (heroId) {
    loadCounters(heroId);
  }
}

async function loadCounters(heroId) {
  counterList.innerHTML = '<li style="color:#666;">加载中...</li>';
  
  const matchups = await fetchHeroMatchups(heroId);
  if (!matchups || matchups.length === 0) {
    counterList.innerHTML = '<li style="color:#666;">暂无counter数据</li>';
    return;
  }
  
  const currentPos = parseInt(selectedPosition);
  
  // 筛选同位置的英雄
  const filteredMatchups = matchups.filter(m => {
    const name = getHeroChineseName(m.hero_id);
    const pos = heroPositions[name];
    return pos === currentPos;
  });
  
  counterList.innerHTML = '';
  if (filteredMatchups.length === 0) {
    counterList.innerHTML = '<li style="color:#666;">该位置暂无counter数据</li>';
    return;
  }
  
    filteredMatchups.forEach(m => {
        const name = getHeroChineseName(m.hero_id);
        const heroInfo = heroData.heroNames[name] || {};
        const imageUrl = heroInfo.en ? `https://steamcdn-a.akamaihd.net/apps/dota2/images/dota_react/heroes/${heroInfo.en.toLowerCase()}.png` : '';
        const winRate = ((m.wins / m.games_played) * 100).toFixed(1);
        const posLabel = heroPositions[name] ? heroPositions[name] + "号位" : "";
        
        const li = document.createElement('li');
        li.className = 'counter-item';
        li.innerHTML = `
          <div class="counter-item-avatar">
            <img src="${imageUrl}" onerror="this.src='https://via.placeholder.com/48x48?text=Hero'" alt="${name}">
          </div>
          <div class="counter-item-info">
            <div class="counter-item-name">${name} <span style="color:#00d4ff;font-size:12px;">${posLabel}</span></div>
            <div class="counter-item-desc">胜率: ${winRate}% (${m.games_played}场)</div>
          </div>
        `;
        li.addEventListener('click', () => showHeroDetail(name));
        counterList.appendChild(li);
      });
}

async function showHeroDetail(hero) {
  console.log('显示英雄详情:', hero);
  
  const heroId = heroNameToId[hero];
  console.log('英雄ID:', heroId, 'hero:', hero);
  
  if (!heroId) {
    console.error('未找到英雄ID:', hero);
    return;
  }
  
  const detail = document.getElementById('heroDetail');
  const detailAvatar = document.getElementById('detailAvatar');
  const detailHeroName = document.getElementById('detailHeroName');
  const detailPosition = document.getElementById('detailPosition');
  const detailItems = document.getElementById('detailItems');
  const detailDesc = document.getElementById('detailDesc');
  
  detailAvatar.innerHTML = `<span>${hero.charAt(0)}</span>`;
  detailHeroName.textContent = hero;
  detailPosition.textContent = heroPositions[hero] ? heroPositions[hero] + '号位' : '未知';
  detailDesc.textContent = '点击上方推荐克制英雄查看详细出装';
  
  detailItems.innerHTML = '<div style="color:#666;">加载中...</div>';
  detail.style.display = 'block';
  
  const items = await fetchHeroItems(heroId);
  console.log('返回的物品数据:', items);
  
    if (items) {
        const getItemsHtml = (itemObj, title) => {
            if (!itemObj || Object.keys(itemObj).length === 0) return '';
            const sorted = Object.entries(itemObj).sort((a, b) => b[1] - a[1]);
            return sorted.slice(0, 5).map(([id, count]) => {
                const name = itemNameMap[id] || id;
                // Try to get item image from Steam CDN
                const imageUrl = `https://steamcdn-a.akamaihd.net/apps/dota2/images/items/${id}_lg.png`;
                return `<div class="item-tag"><img src="${imageUrl}" onerror="this.src='https://via.placeholder.com/40x40?text=Item'" alt="${name}" width="32" height="32"><span>${name}</span></div>`;
            }).join('');
        };
        
        const startItems = getItemsHtml(items.start_game_items, '出门装');
        const earlyItems = getItemsHtml(items.early_game_items, '前期');
        const midItems = getItemsHtml(items.mid_game_items, '中期');
        const lateItems = getItemsHtml(items.late_game_items, '后期');
        
        let html = '';
        if (startItems) html += `<div class="items-timeline-phase"><h4>出门装</h4><ul>${startItems}</ul></div>`;
        if (earlyItems) html += `<div class="items-timeline-phase"><h4>前期</h4><ul>${earlyItems}</ul></div>`;
        if (midItems) html += `<div class="items-timeline-phase"><h4>中期</h4><ul>${midItems}</ul></div>`;
        if (lateItems) html += `<div class="items-timeline-phase"><h4>后期</h4><ul>${lateItems}</ul></div>`;
        
        if (html) {
            detailItems.innerHTML = html;
        } else {
            detailItems.innerHTML = '<div style="color:#666;">暂无物品数据</div>';
        }
    } else {
        detailItems.innerHTML = '<div style="color:#666;">暂无物品数据</div>';
    }
  
  detail.scrollIntoView({ behavior: 'smooth' });
}

function renderPopularHeroes(position) {
  if (!popularContent) return;
  
  const heroes = popularHeroesData[position] || [];
  popularContent.innerHTML = '';
  
  heroes.forEach(hero => {
    const card = document.createElement('div');
    card.className = 'popular-hero-card';
    card.innerHTML = `
      <div class="popular-hero-header">
        <div class="popular-hero-name">${hero.name}（${hero.nick}）</div>
        <div class="popular-hero-tier">${hero.tier}</div>
      </div>
      <div class="popular-hero-stats">${hero.stats}</div>
      <div class="popular-hero-desc">${hero.desc}</div>
    `;
    card.addEventListener('click', () => showHeroDetail(hero.name));
    popularContent.appendChild(card);
  });
}

window.onload = init;
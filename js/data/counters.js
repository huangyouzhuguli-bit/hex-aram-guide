// Enemy Team Comp Analyzer & Practical In-Game Counter Engine
// Covers all 173 champions using curated threat flags + role fallback.

const TANK_IDS = new Set([
  'Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Trundle', 'Alistar', 'Galio', 'Sett',
  'Malphite', 'Ornn', 'Chogath', 'Amumu', 'Sejuani', 'Nautilus', 'Leona', 'Rammus',
  'Zac', 'Skarner', 'KSante', 'Poppy', 'Rell', 'Braum', 'Shen', 'Nunu', 'Blitzcrank', 'Urgot'
]);

const HEALER_IDS = new Set([
  'Soraka', 'Sona', 'Yuumi', 'Seraphine', 'Nami', 'Milio', 'Vladimir', 'Swain',
  'DrMundo', 'Aatrox', 'Briar', 'Warwick', 'Kayn', 'Sylas', 'Illaoi', 'Zac',
  'Fiora', 'Irelia', 'MasterYi', 'Yasuo', 'Yone', 'Samira', 'Trundle', 'Maokai', 'Olaf', 'Senna'
]);

const POKE_IDS = new Set([
  'Ezreal', 'Ashe', 'Kaisa', 'Varus', 'Jayce', 'MissFortune', 'Maokai', 'Jhin',
  'Caitlyn', 'Xerath', 'Lux', 'Ziggs', 'KogMaw', 'Zoe', 'Brand', 'Teemo', 'Morgana',
  'Velkoz', 'Hwei', 'Nidalee', 'Heimerdinger', 'Zyra', 'Malzahar', 'Anivia', 'Karma',
  'Mel', 'Aurora', 'Smolder', 'Corki', 'Senna', 'Sivir'
]);

const ASSASSIN_IDS = new Set([
  'Zed', 'Kayn', 'Pyke', 'Katarina', 'Ekko', 'Akali', 'Talon', 'Khazix', 'Rengar',
  'Fizz', 'Evelynn', 'Qiyana', 'Leblanc', 'Nocturne', 'Shaco', 'Naafiri', 'Ambessa',
  'MasterYi', 'Briar', 'Diana', 'Kassadin', 'Samira', 'Viego', 'Locke', 'LeeSin'
]);

const HARD_CC_IDS = new Set([
  'Blitzcrank', 'Thresh', 'Nautilus', 'Leona', 'Alistar', 'Amumu', 'Sejuani',
  'Maokai', 'Malphite', 'Morgana', 'Lux', 'Ashe', 'Lissandra', 'Galio', 'Rell',
  'Poppy', 'Shen', 'TwistedFate', 'Neeko', 'Seraphine', 'Annie', 'Zoe', 'Fiddlesticks', 'Vi'
]);

const AP_HEAVY_IDS = new Set([
  'TwistedFate', 'Brand', 'Teemo', 'Karthus', 'Morgana', 'Rumble', 'Vladimir', 'Ryze',
  'Swain', 'Viktor', 'Xerath', 'Lux', 'Ziggs', 'KogMaw', 'Zoe', 'Sona', 'Soraka',
  'Seraphine', 'Lillia', 'Ahri', 'AurelionSol', 'Kayle', 'Ekko', 'Yuumi',
  'Akali', 'Anivia', 'Annie', 'Aurora', 'Azir', 'Cassiopeia', 'Diana', 'Elise',
  'Evelynn', 'Fiddlesticks', 'Fizz', 'Gragas', 'Gwen', 'Heimerdinger', 'Hwei',
  'Kassadin', 'Kennen', 'Leblanc', 'Lissandra', 'Malzahar', 'Mel', 'Neeko',
  'Nidalee', 'Orianna', 'Sylas', 'Syndra', 'Taliyah', 'Veigar', 'Velkoz', 'Vex', 'Zyra', 'Katarina'
]);

const AD_HEAVY_IDS = new Set([
  'Ezreal', 'Ashe', 'Gangplank', 'Varus', 'Jayce', 'MissFortune', 'Jhin', 'Caitlyn',
  'Twitch', 'Vayne', 'Lucian', 'Samira', 'Graves', 'Urgot', 'Garen', 'Yasuo', 'Zed',
  'Pyke', 'MasterYi', 'XinZhao', 'Sett', 'Tryndamere', 'Jax', 'Aatrox', 'Darius',
  'Yone', 'Draven', 'LeeSin', 'Kayn', 'Akshan', 'Aphelios', 'Belveth', 'Briar',
  'Camille', 'Corki', 'Fiora', 'Hecarim', 'Irelia', 'JarvanIV', 'Jinx', 'Kalista',
  'Khazix', 'Kindred', 'Kled', 'Naafiri', 'Nilah', 'Nocturne', 'Olaf', 'Pantheon',
  'Qiyana', 'Quinn', 'RekSai', 'Renekton', 'Rengar', 'Riven', 'Senna', 'Sivir',
  'Smolder', 'Talon', 'Tristana', 'Vi', 'Viego', 'Xayah', 'Yorick', 'Yunara', 'Zeri', 'Zaahen'
]);

// Crisp 1-sentence micro-play tips against notorious ARAM: Mayhem enemies
const SPECIFIC_ENEMY_TIPS = {
  Blitzcrank: '对面有【机器人】：永远躲在小兵背后，他没出 Q 前别贪兵往前晃！',
  Thresh: '对面有【锤石】：注意斜走位躲钩子，残血别贴着他灯笼拉来的位置。',
  Nautilus: '对面有【泰坦】：钩子判定很宽，脆皮别吃他闪现 R 点名，早补水银/金身。',
  Malphite: '对面有【石头人】：队形散开站！永远别五个人抱团挤一条线吃大招撞五个。',
  Teemo: '对面有【提莫】：残血千万别追进草丛，跟着兵线慢慢推进让小兵踩雷！',
  Karthus: '对面有【死歌】：如果自己是脆皮，留好【金身】或【你摸不到】专门躲他的 R 唱诗。',
  Vladimir: '对面有【吸血鬼】：尽早出重伤！别站在他红怒 Q 距离里白给他抽血，也别吃他大招圈。',
  Swain: '对面有【乌鸦】：他开大招时立刻拉开断掉吸链！站在原地跟他拼永远打不过。',
  MasterYi: '对面有【剑圣】：所有硬控务必留给他进场那 1 秒！别开局就把控甩给前排。',
  Tryndamere: '对面有【蛮王】：他开大招 5 秒锁血时立刻后撤拉扯/丢减速，别站撸换血。',
  Kayn: '对面有【凯隐】：脆皮小心墙边突然出来的蓝凯 W！红凯务必早出重伤。',
  Soraka: '对面有【奶妈】：第一件/第二件直接补重伤！团战先切或逼退奶妈，打前排等于白打。',
  Yuumi: '对面有【猫咪】：重伤必出，集火先把她挂着的宿主秒掉或控死。',
  Sion: '对面有【塞恩】：听到开车声立刻贴墙/往两侧闪避，别站在正中间白吃击飞。',
  DrMundo: '对面有【蒙多】：尽早补重伤+百分比装（破败/兰德里/大穿甲），躲掉 Q 菜刀拉扯打。',
  TahmKench: '对面有【塔姆】：被舔两层立刻拉开！叠满三层会被吞回去送塔。',
  Ashe: '对面有【寒冰】：如果是居家办公 AP 寒冰，永远横向走位躲 R 水晶箭，出轻灵/水银鞋。',
  Zed: '对面有【劫】：脆皮必出中娅沙漏/夜之锋刃，他 R 落地的瞬间按金身废掉整套伤害。',
  Aatrox: '对面有【剑魔】：早出重伤，躲开 Q 锋刃外圈红框就能轻松赢下对拼。',
  Fiddlesticks: '对面有【稻草人】：草丛边缘永远保持警惕，他跳大瞬间拉开或用位移打断。',
  Brand: '对面有【火男】：别和队友贴在一起站！吃他 R 弹射直接全队蒸发。',
  Fizz: '对面有【小鱼人】：交完 E 落地才脆，被挂大鱼立刻远离队友或按金身。',
  Amumu: '对面有【阿木木】：和队友保持距离防他 Q 闪开 R 控全队。',
  Caitlyn: '对面有【女警】：留意草丛和塔下的夹子，穿甲流锁头大招找肉队友帮忙挡！',
  TwistedFate: '对面有【卡牌】：看他切出黄牌立刻退半步，别吃火炮黄牌+双Q秒杀。'
};

export function analyzeEnemyComp(enemyChamps, myChamp, myBuild) {
  if (!enemyChamps || !enemyChamps.length) return null;

  const isApBuild = myBuild.coreItems.some(id => [3118, 6655, 6653, 4645, 3089, 2503, 6617, 3115].includes(id))
    || myChamp.role === 'mage' || myChamp.role === 'support';
  const isTankBuild = myChamp.role === 'tank' && !myBuild.name.includes('AP');

  const counts = { tank: 0, healer: 0, poke: 0, assassin: 0, cc: 0, ap: 0, ad: 0 };
  for (const e of enemyChamps) {
    if (TANK_IDS.has(e.id) || e.role === 'tank') counts.tank++;
    if (HEALER_IDS.has(e.id)) counts.healer++;
    if (POKE_IDS.has(e.id) || e.role === 'poke') counts.poke++;
    if (ASSASSIN_IDS.has(e.id)) counts.assassin++;
    if (HARD_CC_IDS.has(e.id)) counts.cc++;
    if (AP_HEAVY_IDS.has(e.id) || e.role === 'mage') counts.ap++;
    if (AD_HEAVY_IDS.has(e.id) || e.role === 'adc') counts.ad++;
  }

  const alerts = [];
  const counterItems = []; // { id, why }
  const counterAugIds = []; // augment ids to boost
  const seenItem = new Set();
  const addItem = (id, why) => {
    if (!seenItem.has(id)) {
      seenItem.add(id);
      counterItems.push({ id, why });
    }
  };

  if (counts.healer >= 1) {
    const antiHealId = isTankBuild ? 3075 : isApBuild ? 3165 : 3033;
    alerts.push({
      level: 'warn',
      title: `对面回血/奶妈多（${counts.healer} 位）→ 必出重伤！`,
      desc: `第 2~3 件装备就先补重伤散件/成装，否则团战打半天对面一口全奶回来。`
    });
    addItem(antiHealId, '克制回血/奶妈，第2~3件尽早做');
  }

  if (counts.tank >= 2) {
    alerts.push({
      level: 'info',
      title: `对面肉盾偏多（${counts.tank} 位大肉）→ 转打坦装备！`,
      desc: `纯穿甲/固定法穿容易刮痧！尽量走百分比伤害和穿透，操作上先拉扯融化前排别硬冲。`
    });
    if (isApBuild) {
      addItem(6653, '百分比灼烧融化大肉');
      addItem(3135, '百分比法穿打坦克');
    } else if (!isTankBuild) {
      addItem(3153, '百分比生命切坦神器');
      addItem(3036, '百分比护甲穿透');
    }
    counterAugIds.push('giant_slayer', 'third_time_harm', 'vulnerable');
  }

  if (counts.assassin >= 1) {
    alerts.push({
      level: 'danger',
      title: `对面有刺客/强切脸（${counts.assassin} 位）→ 保命第一！`,
      desc: `别只顾着堆输出装！控制技能留给刺客突进那 1 秒，脆皮务必提前准备金身/护盾/无敌帧卡。`
    });
    if (isApBuild && myChamp.role !== 'support') addItem(3157, '防刺客秒杀神装');
    else if (!isTankBuild) addItem(6673, '残血盾弓保命反打');
    if (isTankBuild) addItem(3143, '减暴击保住阵线');
    counterAugIds.push('cant_touch_this', 'escape_plan', 'shrink_ray');
  }

  if (counts.poke >= 2) {
    alerts.push({
      level: 'info',
      title: `对面长手丢子多（${counts.poke} 位）→ 别站原地挨消耗！`,
      desc: `走位多扭技能，找角度用雪球强开贴脸，一旦贴上长手法师/丢子基本就赢了一半。`
    });
    addItem(3009, '提速扭技能好走位');
    if (isTankBuild) addItem(2504, '超厚魔抗盾抗消耗');
    counterAugIds.push('biggest_snowball', 'fast_feet', 'shrink_engine');
  }

  if (counts.cc >= 2) {
    alerts.push({
      level: 'warn',
      title: `对面硬控链多（${counts.cc} 位）→ 鞋子必换水银靴！`,
      desc: `开团别第一个盲目冲进控制圈，等对面交完关键控制再进场输出。`
    });
    addItem(3111, '韧性减少被控时间');
    counterAugIds.push('colossus_courage', 'escape_plan');
  }

  if (counts.ad >= 3 && counts.ad > counts.ap) {
    alerts.push({
      level: 'warn',
      title: `对面菜刀/多 AD（${counts.ad} 位）→ 护甲收益爆炸！`,
      desc: `前排战士优先叠护甲装，刷到【装甲冲击】闭眼拿，又肉伤害又比对面高！`
    });
    if (isTankBuild || myChamp.role === 'fighter') {
      addItem(3110, '克制攻速与多AD');
      addItem(3047, '护甲鞋格挡普攻');
      counterAugIds.push('armor_blast');
    }
  } else if (counts.ap >= 3 && counts.ap > counts.ad) {
    alerts.push({
      level: 'info',
      title: `对面多 AP 法师（${counts.ap} 位）→ 早做魔抗！`,
      desc: `对面魔法伤害溢出，早补魔抗装（败魔/自然之力/饮魔刀）直接废掉一半伤害！`
    });
    if (isTankBuild) {
      addItem(2504, '克制多AP爆发');
      addItem(4401, '叠加高魔抗+移速');
    } else if (!isApBuild) {
      addItem(3156, 'AD防AP秒杀护盾');
    }
  }

  // Specific champion micro tips (up to 4 most relevant)
  const microTips = [];
  for (const e of enemyChamps) {
    if (SPECIFIC_ENEMY_TIPS[e.id]) {
      microTips.push({ champ: e, text: SPECIFIC_ENEMY_TIPS[e.id] });
    }
  }

  // Fallback general summary if 1 mild enemy added
  if (!alerts.length) {
    alerts.push({
      level: 'info',
      title: '已记录对面阵容 · 继续添加更多敌人',
      desc: '最多可填 5 个对面英雄！填得越全，系统给你的重伤/魔抗/护甲/金身变阵与操作口诀越准。'
    });
  }

  return {
    counts,
    alerts,
    counterItems: counterItems.slice(0, 5),
    counterAugIds: [...new Set(counterAugIds)],
    microTips: microTips.slice(0, 5)
  };
}

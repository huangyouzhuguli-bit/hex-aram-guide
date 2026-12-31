// Curated 2026 海克斯大乱斗 (ARAM: Mayhem) Augment Codex & Synergy Graph
// Every augment has:
// - followUps: ordered list of best subsequent cards if you pick this FIRST
// - antiSynergies: cards to AVOID pairing with this card
// - itemPivot: recommended item pivot direction when picked

export const AUGMENTS = [
  // ============== 棱彩阶 (Prismatic) ==============
  {
    id: 'jeweled_gauntlet',
    name: '珠光护手',
    alias: '宝石手套',
    en: 'Jeweled Gauntlet',
    tier: 'prismatic',
    tags: ['技能暴击', '爆发', 'AP/AD通用'],
    effect: '非持续性伤害技能可以暴击（140%伤害），并提供基于法强的额外暴击率。',
    synergyNote: '法系/爆发型技能流绝对天花板。注意【残疫】毒圈判定为非持续伤害，可联动暴击！',
    itemPivot: { label: '暴击/法爆流', items: [3118, 4645, 3089], tip: '法师直接走残疫+影焰+大帽；技能型AD可转收集者+无尽拉满暴击率！' },
    followUps: [
      { id: 'vulnerable', grade: 'S', reason: '双暴击体系：把持续灼烧和装备特效也变成暴击，伤害直接翻倍。' },
      { id: 'magic_missile', grade: 'S', reason: '每次发射的飞弹都能独立触发暴击判定，满屏黄字蒸发脆皮。' },
      { id: 'eureka', grade: 'A', reason: '高法强转巨额急速，技能暴击频率拉满。' },
      { id: 'big_shot', grade: 'A', reason: '进一步放大技能暴击的数字，实现一发秒人。' },
      { id: 'infernal_conduit', grade: 'A', reason: '高频技能刷新冷却，让暴击技能无缝衔接。' },
      { id: 'cant_touch_this', grade: 'B', reason: '输出已经溢出时补一张无敌帧防止暴毙。' }
    ],
    antiSynergies: [
      { id: 'dual_wield', reason: '走技能暴击流就别混搭纯平A特效，属性互相稀释。' },
      { id: 'draw_your_sword', reason: '远程丢子拿珠光后再变近战会丧失安全输出环境。' }
    ],
    bestChamps: ['Ezreal', 'Ashe', 'Brand', 'Vladimir', 'Lux', 'Xerath', 'Maokai', 'Karthus', 'Katarina', 'MissFortune', 'Ziggs', 'Caitlyn']
  },
  {
    id: 'cant_touch_this',
    name: '你摸不到',
    alias: '碰不到的/别想碰我',
    en: "Can't Touch This",
    tier: 'prismatic',
    tags: ['保命', '大招', '万金油'],
    effect: '施放终极技能（R）后进入3秒伤害免疫状态，冷却约8秒。',
    synergyNote: '大招CD越短越逆天！派克、安妮、杰斯、维克托、莎弥拉、吸血鬼拿了几乎死不掉。',
    itemPivot: { label: '大招急速拉扯流', items: [3118, 6696, 3158], tip: '优先把大招CD压进8秒附近（AP残疫 / AD公理圆弧），每波进场都是无敌帧！' },
    followUps: [
      { id: 'ultimate_revolution', grade: 'S', reason: '双倍大招=双倍无敌帧，对面根本打不到你。' },
      { id: 'eureka', grade: 'S', reason: '叠高技能急速让大招冷却追上8秒免疫内置CD。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '有了无敌保命底气，直接补极致爆发技能暴击。' },
      { id: 'blade_waltz', grade: 'A', reason: '大招无敌+不可选取华尔兹，刺客进场零风险收割。' },
      { id: 'back_to_basics', grade: 'C', reason: '绝对冲突！详见避坑提示。' }
    ].filter(x => x.grade !== 'C'),
    antiSynergies: [
      { id: 'back_to_basics', reason: '致命冲突！【回归基本功】会封印大招，导致【你摸不到】彻底废掉！' }
    ],
    bestChamps: ['Samira', 'Pyke', 'Vladimir', 'Viktor', 'Ashe', 'Jayce', 'Brand', 'Kaisa', 'Ezreal']
  },
  {
    id: 'back_to_basics',
    name: '回归基本功',
    alias: '封印大招',
    en: 'Back to Basics',
    tier: 'prismatic',
    tags: ['机制质变', '小技能爆发', '黑科技'],
    effect: '封印你的终极技能（R），但大幅提升小技能伤害、治疗量、护盾值与技能急速。',
    synergyNote: '船长、瑞兹、卡特/杰斯等靠小技能吃饭的英雄拿到直接成神！但千万别拿大招流装备/卡！',
    itemPivot: { label: '极致小技能流', items: [3508, 6676, 3031], tip: '船长直接无尽暴击一桶毁天灭地；绝对不要出残疫或公理圆弧！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '高额小技能增伤再乘暴击，二连桶/瑞兹EQ直接秒满血。' },
      { id: 'bread_and_cheese', grade: 'S', reason: '核心小技能冷却再砍一半，变成真正的无缝机关枪。' },
      { id: 'one_by_one', grade: 'A', reason: '杰斯/盖伦/船长把攻速全转AD，小技能面板爆炸。' },
      { id: 'spell_crit_cast', grade: 'A', reason: '暴击率转技能急速，小技能又痛又快。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '让强化后的高频小技能全部附带攻击特效。' }
    ],
    antiSynergies: [
      { id: 'cant_touch_this', reason: '大招被封印，无法触发大招免疫！' },
      { id: 'ultimate_revolution', reason: '大招被封印，刷新大招完全作废！' },
      { id: 'sniper_prodigy', reason: '若核心依赖大招频率则收益大打折扣。' }
    ],
    bestChamps: ['Gangplank', 'Ryze', 'Jayce', 'Garen', 'Ezreal', 'Urgot']
  },
  {
    id: 'infernal_conduit',
    name: '炼狱导管',
    alias: '灼烧减CD',
    en: 'Infernal Conduit',
    tier: 'prismatic',
    tags: ['灼烧减CD', '持续伤害', 'AP'],
    effect: '技能命中施加可无限叠加的灼烧伤害，且每次灼烧都会减少你的基础技能冷却。',
    synergyNote: '火男、兰博、莫甘娜、提莫、大树、莉莉娅的本命神卡！灼烧越频繁技能越没CD。',
    itemPivot: { label: '双面具冰杖灼烧流', items: [6653, 2503, 3116], tip: '必出兰德里+黯炎火炬+冰杖，持续触发灼烧层数和减CD循环！' },
    followUps: [
      { id: 'magic_missile', grade: 'S', reason: '每次技能多发飞弹=多层导管判定，CD瞬间清零。' },
      { id: 'vulnerable', grade: 'S', reason: '让导管灼烧和双面具全部暴击，烫人像掉真伤。' },
      { id: 'ice_cold', grade: 'A', reason: '减速控制拉满，让敌人站在灼烧圈里动不了。' },
      { id: 'eureka', grade: 'A', reason: '超高基础急速叠加导管减CD，直接化身无限火力。' },
      { id: 'mind_to_matter', grade: 'B', reason: '灼烧法师缺生存时用蓝量转血量站撸。' }
    ],
    antiSynergies: [
      { id: 'draw_your_sword', reason: '持续消耗型法师需要拉扯距离，变近战很容易蒸发。' },
      { id: 'dual_wield', reason: '不走平A路线就别浪费棱彩/黄金卡位。' }
    ],
    bestChamps: ['Brand', 'Teemo', 'Morgana', 'Rumble', 'Maokai', 'MissFortune', 'Swain', 'Karthus', 'Ziggs']
  },
  {
    id: 'draw_your_sword',
    name: '亮出你的剑',
    alias: '亮剑/变近战',
    en: 'Draw Your Sword',
    tier: 'prismatic',
    tags: ['黑科技', '机制质变', 'AD/战士'],
    effect: '将远程英雄变成近战攻击距离，换取巨额攻击力、攻速、生命值、吸血与移速加成。',
    synergyNote: '男枪、厄加特、莎弥拉、韦鲁斯/部分射手的超爽数值怪玩法，贴脸伤害根本看不懂！',
    itemPivot: { label: '贴脸重装暴击/吸血', items: [3074, 3072, 3053], tip: '补吸血、巨盾和坦度防止贴脸暴毙，靠超模面板砍瓜切菜！' },
    followUps: [
      { id: 'blade_waltz', grade: 'S', reason: '解决近战化进场难问题，不可选取突进贴脸直接融化对面。' },
      { id: 'tap_dancer', grade: 'S', reason: '移速攻速越A越快，粘着脆皮一路狂砍。' },
      { id: 'mystic_punch', grade: 'A', reason: '贴脸平A疯刷位移和小技能CD。' },
      { id: 'dual_wield', grade: 'A', reason: '超模AD加成乘上双重打击特效。' },
      { id: 'goliath', grade: 'A', reason: '体型血量再膨胀，变成远程皮近战数值的大Boss。' }
    ],
    antiSynergies: [
      { id: 'jeweled_gauntlet', reason: '拿了亮剑就是为了超远变贴脸平A，别再玩纯远程丢子流。' },
      { id: 'sniper_prodigy', reason: '距离缩短后与600码外远程触发机制矛盾。' }
    ],
    bestChamps: ['Graves', 'Urgot', 'Samira', 'Lucian', 'Vayne']
  },
  {
    id: 'dual_wield',
    name: '双刀流',
    alias: '攻速翻倍/额外攻击',
    en: 'Dual Wield',
    tier: 'prismatic',
    tags: ['普攻特效', '攻速', 'ADC'],
    effect: '攻击时额外发射箭矢施加效能削减的攻击特效，并获得 10% 总攻击速度（OP.GG 16.24 实测）。',
    synergyNote: '特效机枪流的核武器！薇恩、大嘴、老鼠、卡莎、寒冰走平A、卢锡安必抢。',
    itemPivot: { label: '极速特效机枪流', items: [3153, 3124, 6672], tip: '核心破败+羊刀+海妖/飓风，让双发特效叠满三环！' },
    followUps: [
      { id: 'bouncing_bees', grade: 'S', reason: '双发+弹跳蜜蜂，团战直接变成弹幕光污染清屏。' },
      { id: 'tap_dancer', grade: 'S', reason: '每次普攻叠加攻速和移速，瞬间突破攻速上限走A飞起。' },
      { id: 'mystic_punch', grade: 'A', reason: '双发普攻狂减技能CD，薇恩无限Q、卡莎无限E。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '技能也能触发特效链，全面覆盖输出循环。' },
      { id: 'third_time_harm', grade: 'A', reason: '双刀快速触发三环真伤。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '致命冲突！【一板一眼】会锁死攻速，废掉双刀流核心体验！' },
      { id: 'jeweled_gauntlet', reason: '走特效平A就别再分散去走AP技能暴击。' }
    ],
    bestChamps: ['Vayne', 'KogMaw', 'Twitch', 'Kaisa', 'Ashe', 'Lucian', 'Trundle', 'Ezreal']
  },
  {
    id: 'bouncing_bees',
    name: '弹跳蜜蜂',
    alias: '小蜜蜂',
    en: 'Bouncing Bees',
    tier: 'prismatic',
    tags: ['普攻特效', 'AOE', '黑科技'],
    effect: '施放技能后的普攻会放出多段弹跳蜜蜂，在多名敌方英雄之间连锁弹射造成特效伤害。',
    synergyNote: '4.0版本公认超模神器！卢锡安、EZ、卡莎、轮子妈、盖伦/旋转类多段英雄爽感拉满。',
    itemPivot: { label: '混伤/特效爆发流', items: [3153, 3078, 3085], tip: '技能衔接平A频繁触发，配破败/海妖/魔宗触发全场连锁。' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '蜜蜂弹跳数量与特效触发频率直接翻倍。' },
      { id: 'mystic_punch', grade: 'S', reason: '技能触发蜜蜂、蜜蜂和普攻再减技能CD，完美闭环！' },
      { id: 'spin_to_win', grade: 'A', reason: '高频旋转/持续技能疯狂刷新蜜蜂任务并加AD。' },
      { id: 'tap_dancer', grade: 'A', reason: '拉扯移速拉满，在安全距离反复扔蜜蜂。' }
    ],
    antiSynergies: [
      { id: 'back_to_basics', reason: '部分依赖大招起手刷蜜蜂的英雄会少一轮爆发（但小技能高频英雄仍可配合）。' }
    ],
    bestChamps: ['Lucian', 'Ezreal', 'Kaisa', 'Vayne', 'Twitch', 'Ashe', 'Garen', 'Yasuo']
  },
  {
    id: 'mystic_punch',
    name: '秘术冲拳',
    alias: '平A减CD',
    en: 'Mystic Punch',
    tier: 'prismatic',
    tags: ['普攻特效', '冷却急速', '机制质变'],
    effect: '攻击特效使各个技能的当前冷却时间缩减 1.25 秒（OP.GG 16.24）。',
    synergyNote: '平A永动机的心脏！EZ的Q、剑圣、卢锡安、卡莎、武器、巨魔拿了直接技能无冷却。',
    itemPivot: { label: '攻速冷却特效流', items: [3078, 6675, 3153], tip: '攻速越高=技能越没CD，可配合迅刃做到无限位移。' },
    followUps: [
      { id: 'tiny_bees', grade: 'S', reason: '寒冰套路⑤：小蜜蜂特效触发秘术冲拳！命中1人-5s、3人-15s，R<20s 直接刷新！' },
      { id: 'dual_wield', grade: 'S', reason: '双倍普攻=双倍减CD，技能像机关枪一样按不过来。' },
      { id: 'tap_dancer', grade: 'S', reason: '攻速无限叠，技能冷却彻底归零。' },
      { id: 'bouncing_bees', grade: 'A', reason: '技能和普攻互相喂招，满屏蜜蜂。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '技能也能触发攻击特效，连环刷CD。' },
      { id: 'cant_touch_this', grade: 'B', reason: '更快刷出大招从而高频触发无敌帧。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '攻速被锁死会导致减CD效率暴跌！' }
    ],
    bestChamps: ['Ezreal', 'Lucian', 'Vayne', 'Kaisa', 'Trundle', 'Yasuo', 'Urgot', 'Graves']
  },
  {
    id: 'eureka',
    name: '尤里卡',
    alias: '灵光一闪',
    en: 'Eureka',
    tier: 'prismatic',
    tags: ['冷却急速', 'AP', '万金油'],
    effect: '获得相当于你 30% 法术强度的技能急速（OP.GG 16.24）。',
    synergyNote: '法系大核终极CD引擎！后期动辄叠出150~250急速，AP寒冰/AP船长/吸血鬼/提莫/泽拉斯秒变无限火力。',
    itemPivot: { label: '高法强极速流', items: [3089, 3118, 4629], tip: '法强越高CD越短，大帽是第一乘区放大器！' },
    followUps: [
      { id: 'archmage', grade: 'S', reason: '超高急速+随机返还技能冷却，真正实现键盘按冒烟。' },
      { id: 'jeweled_gauntlet', grade: 'S', reason: '技能又快又暴击，大帽子收益同时拉满两张卡！' },
      { id: 'infernal_conduit', grade: 'A', reason: '急速叠加灼烧减CD，实现技能无缝衔接。' },
      { id: 'infinite_recursion', grade: 'A', reason: '冷却压缩到极限后触发无限递归连发。' },
      { id: 'mind_to_matter', grade: 'B', reason: '蓝量高法强流补足生存血量。' }
    ],
    antiSynergies: [
      { id: 'dual_wield', reason: '纯AD平A英雄法强为0，拿了等于白板卡！' }
    ],
    bestChamps: ['Ezreal', 'Ashe', 'Gangplank', 'Vladimir', 'Lux', 'Xerath', 'Ziggs', 'Teemo', 'Swain', 'Ryze', 'Viktor', 'Kaisa', 'Sona', 'Brand', 'Karthus']
  },
  {
    id: 'blade_waltz',
    name: '利刃华尔兹',
    alias: '老版剑姬大招',
    en: 'Blade Waltz',
    tier: 'prismatic',
    tags: ['刺客', '无敌帧', '黑科技'],
    effect: '替换一个召唤师技能，施放后进入不可选取状态并连续突进斩击周围敌人。',
    synergyNote: '刺客/进场射手封神卡！莎弥拉开大接华尔兹、劫/派克/男枪/厄加特无伤切后排。',
    itemPivot: { label: '高爆发穿甲/吸血', items: [6676, 3031, 6696], tip: '高额AD和暴击/特效会让华尔兹每一段斩击都致命。' },
    followUps: [
      { id: 'cant_touch_this', grade: 'S', reason: '大招无敌+华尔兹不可选取，对面全程选不到你！' },
      { id: 'draw_your_sword', grade: 'S', reason: '亮剑超模面板完美放大华尔兹每一刀的伤害。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '华尔兹多段斩击附带特效，瞬间融化脆皮。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '技能暴击体系可让刺客斩击伤害再翻一档。' }
    ],
    antiSynergies: [
      { id: 'sniper_prodigy', reason: '主打贴脸斩击，与超远距离触发卡思路相反。' }
    ],
    bestChamps: ['Samira', 'Pyke', 'Zed', 'Graves', 'Urgot', 'Katarina', 'Yasuo', 'Garen']
  },
  {
    id: 'goliath',
    name: '歌利亚巨人',
    alias: '巨化加血',
    en: 'Goliath',
    tier: 'prismatic',
    tags: ['坦克巨化', '生命值', 'Boss'],
    effect: '体型变大，获得 35% 最大生命值和 15% 适应之力（OP.GG 16.24）。',
    synergyNote: '塞恩、蒙多、塔姆、大树、盖伦的终极团战Boss门票！配合心之钢视觉和战力双重压迫。',
    itemPivot: { label: '心之钢巨神兵流', items: [3084, 3748, 3065], tip: '心之钢叠血→巨九转伤害→振奋放大回复，越打越强！' },
    followUps: [
      { id: 'steel_your_heart', grade: 'S', reason: '心之钢叠加效率暴涨，血量轻松突破上万。' },
      { id: 'tank_engine', grade: 'S', reason: '参与击杀继续叠血量和体型，变成堵路哥斯拉。' },
      { id: 'celestial_body', grade: 'A', reason: '再加巨额固定生命值，前面一堵山对面绝望。' },
      { id: 'armor_blast', grade: 'A', reason: '肉装护甲越高爆发越恐怖，坦克也能秒C位。' },
      { id: 'protein_shake', grade: 'A', reason: '双抗大幅转化为治疗与护盾增幅，打不死的小强。' }
    ],
    antiSynergies: [
      { id: 'giant_slayer', reason: '自己体型越大【巨人杀手】反而触发越少。' }
    ],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Trundle', 'Garen', 'Blitzcrank', 'Urgot', 'Swain']
  },
  {
    id: 'sniper_prodigy',
    name: '精准奇才',
    alias: '狙击天才/自动EZ大',
    en: 'Trueshot Prodigy',
    tier: 'prismatic',
    tags: ['丢子', '远程', '黑科技'],
    effect: '对600码以上的敌方英雄造成伤害时，自动向其发射一道超远距离的伊泽瑞尔大招（精准弹幕）。',
    synergyNote: '丢子流梦中情卡！AP EZ、寒冰、泽拉斯、拉克丝、卡莎、韦鲁斯、吉格斯拿了人在塔下挂机收头！',
    itemPivot: { label: '远距离灼烧/AP爆发', items: [3118, 6655, 4628], tip: '残疫+视界专注+卢登，一次Poke触发全屏精准弹幕！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '自动发射的EZ大招也能吃技能暴击，一发半血！' },
      { id: 'magic_missile', grade: 'S', reason: '远距离Poke同时触发飞弹+EZ大招，满屏弹道轰炸。' },
      { id: 'eureka', grade: 'A', reason: '技能丢得越快，自动弹幕刷新越频繁。' },
      { id: 'infernal_conduit', grade: 'A', reason: '远程技能触发灼烧减CD，持续全图轰炸。' }
    ],
    antiSynergies: [
      { id: 'draw_your_sword', reason: '变近战后无法稳定在600码外触发精准弹幕。' },
      { id: 'blade_waltz', reason: '近身突进思路与远程挂机丢子冲突。' }
    ],
    bestChamps: ['Ezreal', 'Ashe', 'Xerath', 'Lux', 'Ziggs', 'Kaisa', 'Varus', 'Jayce', 'Jhin', 'Caitlyn', 'MissFortune', 'Gangplank', 'KogMaw', 'Zoe']
  },
  {
    id: 'windspeaker',
    name: '风语者的祝福',
    alias: '双抗奶盾',
    en: "Windspeaker's Blessing",
    tier: 'prismatic',
    tags: ['奶盾辅助', '团队', 'S+胜率'],
    effect: '治疗与护盾会大幅提升目标的护甲与魔抗（版本T0级辅助胜率卡）。',
    synergyNote: '琴女、索拉卡等软辅拿到胜率直接起飞！团队肉度凭空多出一整套抗性装。',
    itemPivot: { label: '团队奶盾永动机', items: [6617, 6621, 3107], tip: '月石+黎明核心+救赎，全队像站在泉水里打架。' },
    followUps: [
      { id: 'critical_healing', grade: 'S', reason: '奶盾暴击翻倍，配合双抗加成让队友死都死不掉。' },
      { id: 'wee_woo', grade: 'S', reason: '高额治疗护盾增幅，让W变成全屏群体满血。' },
      { id: 'apex_inventor', grade: 'A', reason: '救赎/月石等主动和特效装备冷却减半！' },
      { id: 'first_aid_kit', grade: 'A', reason: '最扎实的白银回复乘区补强。' }
    ],
    antiSynergies: [
      { id: 'back_to_basics', reason: '部分依赖大招救场的辅助谨慎选择（琴女可看流派权衡）。' }
    ],
    bestChamps: ['Sona', 'Soraka', 'Morgana', 'Lux']
  },
  {
    id: 'infinite_recursion',
    name: '无限递归',
    alias: '递归刷CD',
    en: 'Infinite Recursion',
    tier: 'prismatic',
    tags: ['冷却急速', 'AP', '黑科技'],
    effect: '施放技能可递归缩减其他技能冷却，叠高急速后技能几乎没有真空期。',
    synergyNote: '法师机关枪天花板！瑞兹、卡莎、EZ、火男、泽拉斯、琴女成型后全屏技能雨。',
    itemPivot: { label: '极限急速流', items: [3118, 4629, 3089], tip: '堆技能急速和蓝量续航，保证无限按技能不断蓝。' },
    followUps: [
      { id: 'eureka', grade: 'S', reason: 'AP转海量急速，递归收益几何倍放大。' },
      { id: 'archmage', grade: 'S', reason: '返还蓝耗和冷却，解决无限丢技能缺蓝痛点。' },
      { id: 'magic_missile', grade: 'A', reason: '无限技能=无限发射跟踪导弹。' },
      { id: 'overflow', grade: 'A', reason: '蓝量充足时额外获得巨额技能增伤。' }
    ],
    antiSynergies: [
      { id: 'dual_wield', reason: '纯平A射手不需要极限技能递归。' }
    ],
    bestChamps: ['Ryze', 'Ezreal', 'Kaisa', 'Sona', 'Xerath', 'Ziggs', 'Brand', 'Lux', 'Vladimir', 'Ashe']
  },
  {
    id: 'ultimate_revolution',
    name: '终极刷新',
    alias: '双倍大招',
    en: 'Ultimate Revolution',
    tier: 'prismatic',
    tags: ['大招', '爆发', '丢子'],
    effect: '释放终极技能后，自动重置一次终极技能冷却（有内置周期）。',
    synergyNote: 'AP船长双倍全图炮幕、AP寒冰双箭齐发、死歌双大招灭世、女枪/拉克丝连射！',
    itemPivot: { label: '大招毁天灭地流', items: [3118, 6696, 3089], tip: 'AP必出残疫，AD必出公理圆弧，每波团直接两发大招清场。' },
    followUps: [
      { id: 'cant_touch_this', grade: 'S', reason: '双倍大招触发两轮伤害免疫，进场稳如泰山。' },
      { id: 'jeweled_gauntlet', grade: 'S', reason: '连续两发都能暴击的大招，直接融化敌方全队。' },
      { id: 'sniper_prodigy', grade: 'A', reason: '超远双大招叠精准弹幕，全图烟花秀。' },
      { id: 'eureka', grade: 'A', reason: '大招刷新周期外也要最短CD压制。' }
    ],
    antiSynergies: [
      { id: 'back_to_basics', reason: '致命冲突！封印大招后完全作废！' }
    ],
    bestChamps: ['Gangplank', 'Ashe', 'Karthus', 'MissFortune', 'Lux', 'Jhin', 'Caitlyn', 'Ezreal', 'Pyke', 'Brand', 'Malphite']
  },
  {
    id: 'tap_dancer',
    name: '踢踏舞',
    alias: '走A加移速攻速',
    en: 'Tap Dancer',
    tier: 'prismatic',
    tags: ['普攻特效', '移速', 'ADC'],
    effect: '每次普攻叠加可观的移动速度，且移动速度按比例转化为攻击速度。',
    synergyNote: '风筝怪兽的梦想！薇恩、寒冰、大嘴、老鼠、卢锡安越A越快，对面永远摸不到你。',
    itemPivot: { label: '风筝攻速流', items: [3006, 3085, 3153], tip: '搭配轻灵/攻速鞋与移速装，突破攻速上限！' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '双发普攻双倍叠层，2秒内移速攻速双拉满。' },
      { id: 'mystic_punch', grade: 'S', reason: '超快攻速疯狂刷新位移技能，根本抓不住。' },
      { id: 'bouncing_bees', grade: 'A', reason: '边跑边甩蜜蜂拉扯到对面砸键盘。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '致命冲突！攻速锁死导致踢踏舞转化直接归零！' }
    ],
    bestChamps: ['Vayne', 'Ashe', 'KogMaw', 'Twitch', 'Lucian', 'Ezreal', 'Graves', 'Yasuo']
  },
  {
    id: 'master_of_duality',
    name: '物法皆修',
    alias: '双修叠面板',
    en: 'Master of Duality',
    tier: 'prismatic',
    tags: ['双修', '成长', '黑科技'],
    effect: '普攻会永久/战斗内叠加法术强度，施放技能则叠加攻击力，双属性循环膨胀。',
    synergyNote: '卡莎、EZ、卡特、提莫、大嘴、武器等双修英雄的神卡，打团越久面板越离谱。',
    itemPivot: { label: '双修特效混伤流', items: [3115, 3124, 3004], tip: '纳什+羊刀+魔宗，技能平A交替按叠满双面板。' },
    followUps: [
      { id: 'stackosaurus', grade: 'S', reason: '叠加效率大幅提高，面板滚雪球般膨胀。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '技能也能触发平A层数，双线起飞。' },
      { id: 'eureka', grade: 'A', reason: '叠出来的巨额AP直接转化为技能急速！' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '双高面板配技能暴击直接炸穿全场。' }
    ],
    antiSynergies: [
      { id: 'celestial_body', reason: '输出双修向核心，避免拿降输出10%的纯坦卡。' }
    ],
    bestChamps: ['Kaisa', 'Ezreal', 'Katarina', 'Teemo', 'KogMaw', 'Twitch', 'Jax']
  },
  {
    id: 'spirit_bomb',
    name: '灵魄炸弹',
    alias: '元气弹',
    en: 'Spirit Bomb',
    tier: 'prismatic',
    tags: ['爆发', '黑科技', '高胜率'],
    effect: '在战斗中积蓄能量并向周围/目标引爆高额范围伤害，团战核爆神卡。',
    synergyNote: '版本高胜率棱彩之一，适合能在人群中站得住或高频率输出的前排法坦/刺客。',
    itemPivot: { label: '团战持续爆发流', items: [3118, 4645, 3157], tip: '配合金身或高坦度稳定引爆灵魄炸弹。' },
    followUps: [
      { id: 'cant_touch_this', grade: 'S', reason: '免疫期间稳稳蓄满核爆。' },
      { id: 'goliath', grade: 'A', reason: '站得越久炸弹伤害越离谱。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '爆发体系叠满斩杀线。' }
    ],
    antiSynergies: [],
    bestChamps: ['Vladimir', 'Brand', 'Swain', 'Katarina', 'Sion', 'Maokai', 'Rumble']
  },
  {
    id: 'giant_slayer',
    name: '巨人杀手',
    alias: '打肉神器',
    en: 'Giant Slayer',
    tier: 'prismatic',
    tags: ['打坦', '移速', 'ADC'],
    effect: '对体型大于自己的敌人造成显著额外伤害，并获得移速加成与体型缩小。',
    synergyNote: '对面塞恩/蒙多/歌利亚怪物多时的解药！薇恩、EZ、泽拉斯、火男、寒冰都极好用。',
    itemPivot: { label: '打坦破甲/百分比', items: [3153, 3036, 6653], tip: '对面多肉时必出破败/大穿甲/面具联动增伤。' },
    followUps: [
      { id: 'dual_wield', grade: 'A', reason: '配合百分比特效瞬间蒸发前排大肉。' },
      { id: 'vulnerable', grade: 'A', reason: '持续伤害暴击+打坦增伤双重融化坦克。' },
      { id: 'shrink_ray', grade: 'B', reason: '进一步拉开体型差，稳定吃满增伤。' }
    ],
    antiSynergies: [
      { id: 'goliath', reason: '致命冲突！变大后根本吃不到巨人杀手的体型差增伤！' }
    ],
    bestChamps: ['Vayne', 'KogMaw', 'Ashe', 'Ezreal', 'Brand', 'Lux', 'Varus', 'Caitlyn']
  },
  {
    id: 'crown_weight',
    name: '王冠之重',
    alias: '无限叠属性',
    en: 'Weight of the Crown',
    tier: 'prismatic',
    tags: ['成长', '高胜率', '黑科技'],
    effect: '通过击杀/机制不断叠加高额属性面板，越到后期滚雪球越恐怖。',
    synergyNote: '4.0 版本人气极高的数值膨胀神器，拿得越早上限越高！',
    itemPivot: { label: '滚雪球核心流', items: [6697, 3089, 3084], tip: 'AD搭狂妄、AP搭大帽、坦克搭心之钢，双倍叠数值！' },
    followUps: [
      { id: 'stackosaurus', grade: 'S', reason: '层数叠加快人一步，中期直接形成碾压。' },
      { id: 'purist_caster', grade: 'S', reason: '寒冰套路④：可联动术师直接转 AP，成型更快！' },
      { id: 'eureka', grade: 'S', reason: '转 AP 出装法强直接换算海量技能急速。' },
      { id: 'giant_power', grade: 'A', reason: '没减CD卡时补百分比AD，配合【无穷饥渴】转急速！' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '超高面板配合暴击乘区一击必杀。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Kaisa', 'Vladimir', 'Sion', 'Jhin', 'Zed', 'Katarina', 'Brand']
  },
  {
    id: 'dazzling_butterfly',
    name: '迷人蝴蝶',
    alias: '辅助核爆',
    en: 'Dazzling Butterfly',
    tier: 'prismatic',
    tags: ['奶盾辅助', '爆发', '黑科技'],
    effect: '让功能型/治疗型或高频施法英雄触发高额单体/范围爆发伤害，软辅也能秒人！',
    synergyNote: '版本高胜率黑科技，琴女/索拉卡/拉克丝/莫甘娜拿到后一边奶人一边秒C位。',
    itemPivot: { label: '半输出奶盾流', items: [6617, 6621, 3089], tip: '月石配大帽/法强装，奶量与蝴蝶爆发双双起飞。' },
    followUps: [
      { id: 'windspeaker', grade: 'S', reason: '既保队友又炸对面，版本最稳软辅组合。' },
      { id: 'wee_woo', grade: 'S', reason: '奶盾频率提高直接带飞蝴蝶输出。' },
      { id: 'eureka', grade: 'A', reason: '高频施法疯狂触发特效。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sona', 'Soraka', 'Lux', 'Morgana']
  },
  {
    id: 'ultra_hydra',
    name: '终极九头蛇',
    alias: '超级溅射',
    en: 'Ultra Hydra',
    tier: 'prismatic',
    tags: ['普攻特效', '战士', '清线'],
    effect: '攻击造成大范围夸张的九头蛇溅射伤害，团战清兵秒脆皮神器。',
    synergyNote: '厄加特、盖伦、塞恩、巨魔、亚索、男枪贴脸砍一刀半队掉血！',
    itemPivot: { label: '巨九/贪欲叠加流', items: [3748, 3074, 3084], tip: '高血量或高AD全面放大九头蛇范围伤害。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '巨型血量配合巨九与终极九头蛇，一刀核爆。' },
      { id: 'dual_wield', grade: 'A', reason: '双倍普攻=双倍全场溅射！' },
      { id: 'draw_your_sword', grade: 'A', reason: '男枪/厄加特贴脸清屏利器。' }
    ],
    antiSynergies: [],
    bestChamps: ['Urgot', 'Sion', 'Trundle', 'Garen', 'Graves', 'Yasuo']
  },
  {
    id: 'big_shot',
    name: '大腕',
    alias: '暴击攻速质变',
    en: 'Big Shot',
    tier: 'prismatic',
    tags: ['技能暴击', '暴击', 'ADC/刺客'],
    effect: '获得 35% 暴击伤害、10% 额外攻击力和 40 额外攻击力，75% 攻速转化为暴击伤害（OP.GG 16.24）。',
    synergyNote: '暴击ADC、烬、女警、船长、亚索及【珠光护手】技能暴击流的超级放大器！',
    itemPivot: { label: '无尽纯暴击流', items: [3031, 6676, 3036], tip: '尽快凑满100%暴击，把暴击倍率放大到极致。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '技能暴击+大腕放大，一发Q或R打出天文数字。' },
      { id: 'spell_crit_cast', grade: 'A', reason: '高暴击同时换算海量技能急速。' },
      { id: 'back_to_basics', grade: 'A', reason: '船长一桶秒全队的究极组合。' }
    ],
    antiSynergies: [],
    bestChamps: ['Gangplank', 'Jhin', 'Caitlyn', 'Yasuo', 'Samira', 'Ezreal', 'Graves']
  },
  {
    id: 'ethereal_weapon',
    name: '虚幻武器',
    alias: '技能附带特效',
    en: 'Ethereal Weapon',
    tier: 'gold',
    tags: ['普攻特效', '机制质变', '双修'],
    effect: '技能可施加攻击特效（每个目标 1 秒冷却）（OP.GG 16.24 为黄金阶 S 级神器）。',
    synergyNote: 'EZ、卡莎、卡特、船长、火男、杰斯、厄加特等技能带多段伤害的英雄拿到就起飞！',
    itemPivot: { label: '特效破败/纳什流', items: [3153, 3115, 3004], tip: '出破败/魔宗/纳什/巫妖，每个技能命中都白嫖特效伤害。' },
    followUps: [
      { id: 'mystic_punch', grade: 'S', reason: '技能也能触发平A特效循环，疯狂刷新CD！' },
      { id: 'third_time_harm', grade: 'S', reason: '技能命中快速叠满三环真伤！' },
      { id: 'dual_wield', grade: 'A', reason: '特效流全面翻倍。' },
      { id: 'magic_missile', grade: 'A', reason: '多段技能同时触发飞弹+特效。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Kaisa', 'Katarina', 'Gangplank', 'Urgot', 'Jayce', 'Brand', 'MissFortune']
  },
  {
    id: 'challenging_clown',
    name: '小丑学院',
    alias: '隐身自爆整活',
    en: 'Clown College',
    tier: 'prismatic',
    tags: ['黑科技', '刺客', '整活'],
    effect: '获得类似小丑的隐身位移背刺与阵亡自爆效果，节目效果拉满。',
    synergyNote: '刺客/塞恩/派克/提莫/开团战士的最爱，隐身进场暴毙还能炸死对面脆皮。',
    itemPivot: { label: '偷袭爆发流', items: [6676, 3142, 6698], tip: '幽梦/收集者提高隐身偷袭一刀斩杀线。' },
    followUps: [
      { id: 'blade_waltz', grade: 'A', reason: '隐身接近接华尔兹，对面毫无反应空间。' },
      { id: 'cant_touch_this', grade: 'A', reason: '隐身开团接无敌帧，极度折磨心态。' }
    ],
    antiSynergies: [],
    bestChamps: ['Pyke', 'Zed', 'Sion', 'Teemo', 'Graves', 'Katarina']
  },
  {
    id: 'high_roller',
    name: '掷骰狂人',
    alias: '锻造器/高阶属性',
    en: 'High Roller',
    tier: 'prismatic',
    tags: ['成长', '黑科技', '经济'],
    effect: '（原套装独立化）大幅提高获取黄金阶/棱彩阶属性锻造器的概率，上限极高。',
    synergyNote: '欧皇专属！后期一堆免费属性锻造器把面板堆成怪物，适合所有大核与滚雪球英雄。',
    itemPivot: { label: '灵活发育大核流', items: [3089, 3031, 3084], tip: '配合经济卡快速起装备再叠加锻造器。' },
    followUps: [
      { id: 'coin_rain', grade: 'S', reason: '双经济发育体系，六神装+满锻造器碾压全场。' },
      { id: 'stackosaurus', grade: 'A', reason: '放大所有属性与成长层数收益。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Kaisa', 'Vladimir', 'Gangplank', 'Sion', 'Ashe']
  },

  // ============== 黄金阶 (Gold) ==============
  {
    id: 'vulnerable',
    name: '易损',
    alias: '弱点/持续伤害暴击',
    en: 'Vulnerability',
    tier: 'gold',
    tags: ['技能暴击', '持续伤害', '装备特效'],
    effect: '装备伤害与技能的持续伤害（DOT）可以暴击，大幅提升灼烧/面具/日炎伤害。',
    synergyNote: '火男、兰博、莫甘娜、提莫、大树、女枪E、塞恩日炎的神级黄金卡！',
    itemPivot: { label: '面具/火炬/暴击混搭', items: [6653, 2503, 4645], tip: '双面具+影焰，让每一跳灼烧都蹦出暴击！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '全技能+持续伤害+装备全部暴击，真正零死角暴击流！' },
      { id: 'infernal_conduit', grade: 'S', reason: '无限叠层灼烧再叠暴击，伤害直接看不懂。' },
      { id: 'magic_missile', grade: 'A', reason: '面具灼烧配合飞弹持续收割。' },
      { id: 'giant_slayer', grade: 'A', reason: '坦克血量越高灼烧暴击越痛。' }
    ],
    antiSynergies: [],
    bestChamps: ['Brand', 'Teemo', 'Morgana', 'Rumble', 'MissFortune', 'Maokai', 'Sion', 'DrMundo', 'Karthus']
  },
  {
    id: 'magic_missile',
    name: '魔法飞弹',
    alias: '跟踪导弹',
    en: 'Magic Missile',
    tier: 'gold',
    tags: ['丢子', '多段', 'AP'],
    effect: '用技能造成伤害时向目标发射3枚跟踪飞弹（按最大生命值造成真实/魔法伤害）。',
    synergyNote: '丢子与持续伤害英雄的绝对核心金卡！火男/EZ/泽拉斯/卡莎/大嘴/寒冰/女枪E狂触发。',
    itemPivot: { label: '高频丢子面具流', items: [3118, 6653, 3116], tip: '技能CD越短、距离越远，飞弹就越多！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '每一发飞弹都能独立触发暴击！' },
      { id: 'infernal_conduit', grade: 'S', reason: '飞弹和技能双重触发导管灼烧减CD！' },
      { id: 'sniper_prodigy', grade: 'S', reason: '远距离命中同时触发飞弹+全屏EZ大招！' },
      { id: 'eureka', grade: 'A', reason: '极速拉满实现无限导弹雨。' }
    ],
    antiSynergies: [],
    bestChamps: ['Brand', 'Ezreal', 'Xerath', 'Lux', 'Kaisa', 'KogMaw', 'Ashe', 'MissFortune', 'Ziggs', 'Teemo', 'Morgana', 'Maokai', 'Varus']
  },
  {
    id: 'one_by_one',
    name: '一板一眼',
    alias: '攻速转AD',
    en: 'Slow and Steady',
    tier: 'gold',
    tags: ['黑科技', '机制质变', 'AD'],
    effect: '攻击速度锁定为固定值，所有额外攻速按高额比例转化为攻击力。',
    synergyNote: '黄金级隐藏神器！杰斯（开W一炮大半血）、盖伦（转得又快又痛）、烬、卡特、船长绝配！',
    itemPivot: { label: '攻速暴击高AD流', items: [3508, 3031, 6676], tip: '买攻速装等于白赚巨额AD，杰斯/盖伦/烬面板轻松破800AD！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '超高AD加成再乘技能暴击，杰斯一炮秒脆皮。' },
      { id: 'back_to_basics', grade: 'S', reason: '船长/杰斯小技能毁天灭地。' },
      { id: 'big_shot', grade: 'A', reason: '高AD+高暴击倍率双重起飞。' },
      { id: 'bread_and_cheese', grade: 'A', reason: '小技能CD越短，高面板利用率越高。' }
    ],
    antiSynergies: [
      { id: 'dual_wield', reason: '致命冲突！攻速锁死会让双刀流特效效率大跌！' },
      { id: 'tap_dancer', reason: '致命冲突！踢踏舞无法突破锁定攻速！' },
      { id: 'mystic_punch', reason: '攻速太慢会导致平A刷CD收益大幅下降。' }
    ],
    bestChamps: ['Jayce', 'Garen', 'Jhin', 'Gangplank', 'Katarina', 'Graves']
  },
  {
    id: 'archmage',
    name: '大法师',
    alias: '施法返还冷却',
    en: 'Archmage',
    tier: 'gold',
    tags: ['冷却急速', 'AP', '丢子'],
    effect: '（原套装独立化）施放技能时随机返还另一个技能相当比例的消耗与冷却时间。',
    synergyNote: '泽拉斯、吉格斯、拉克丝、EZ、寒冰、琴女、瑞兹的“无限火力”开关！',
    itemPivot: { label: '高频丢子CD流', items: [3118, 6655, 3158], tip: '优先保证蓝量循环与技能急速，技能根本停不下来。' },
    followUps: [
      { id: 'purist_caster', grade: 'S', reason: '寒冰【大法师+术师】仅需 190 技能急速即可 ER 无限互刷大招！' },
      { id: 'eureka', grade: 'S', reason: '高法强转急速+大法师返还CD，直接冲破 230 急速无限大招。' },
      { id: 'infinite_recursion_opgg', grade: 'S', reason: '60+ 急速叠加击杀叠 CD，稳稳迈过 ER 互刷线。' },
      { id: 'shrink_engine', grade: 'A', reason: '居家办公超远丢大不死叠层，急速轻松破表。' },
      { id: 'overflow', grade: 'A', reason: '靠大法师返还蓝耗，直接吃满溢流增伤。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '把无限释放的技能变成无限暴击！' }
    ],
    antiSynergies: [],
    bestChamps: ['Xerath', 'Ziggs', 'Lux', 'Ezreal', 'Ashe', 'Sona', 'Ryze', 'Kaisa', 'Morgana', 'Brand', 'Viktor']
  },
  {
    id: 'apex_inventor',
    name: '顶级发明家',
    alias: '装备CD减半',
    en: 'Apex Inventor',
    tier: 'gold',
    tags: ['装备特效', '坦克巨化', '辅助'],
    effect: '获得巨额装备急速（主动/被动触发装备冷却时间大幅缩短约50%+）。',
    synergyNote: '心之钢、无终恨意、卢登、救赎、金身、日炎、末日寒冬拿到它直接变神装！',
    itemPivot: { label: '高触发装备流', items: [3084, 2502, 3119], tip: '坦克必出心之钢+无终恨意+末日寒冬；辅助必出救赎+月石；法师卢登/金身狂转！' },
    followUps: [
      { id: 'steel_your_heart', grade: 'S', reason: '心之钢冷却减半，打一次团敲对面三次钢！' },
      { id: 'goliath', grade: 'S', reason: '血量翻倍配合高频无终恨意，团战永不掉血。' },
      { id: 'windspeaker', grade: 'A', reason: '救赎/月石疯狂触发，团队不死泉水。' },
      { id: 'cant_touch_this', grade: 'A', reason: '配合短CD金身，对面全程都在打空气。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Blitzcrank', 'Sona', 'Soraka', 'Vladimir', 'Ezreal']
  },
  {
    id: 'celestial_body',
    name: '星界躯体',
    alias: '巨量血量',
    en: 'Celestial Body',
    tier: 'gold',
    tags: ['坦克巨化', '保命', '生命值'],
    effect: '获得巨额固定最大生命值（约1250~1500点），代价是造成伤害降低10%。',
    synergyNote: '前排坦克、开团硬辅（塞恩/蒙多/塔姆/机器人/大树）无脑拿，前期肉到对面绝望。',
    itemPivot: { label: '纯肉抗压开团流', items: [3084, 3068, 3065], tip: '先手肉装叠加血量乘区，抗住伤害交给队友输出。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '百分比血量乘区叠加固定1500血，肉度直接封顶。' },
      { id: 'tank_engine', grade: 'S', reason: '击杀助攻持续叠血量，越打越像Boss。' },
      { id: 'mind_to_matter', grade: 'A', reason: '法力装坦克血量直接突破天际。' },
      { id: 'armor_blast', grade: 'A', reason: '用护甲转化伤害弥补-10%输出惩罚。' }
    ],
    antiSynergies: [
      { id: 'jeweled_gauntlet', reason: '纯C位不要为了肉拿-10%伤害惩罚。' },
      { id: 'master_of_duality', reason: '与双修极速输出思路相悖。' }
    ],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Blitzcrank', 'Maokai', 'Trundle']
  },
  {
    id: 'critical_healing',
    name: '暴击治疗',
    alias: '奶盾暴击',
    en: 'Critical Healing',
    tier: 'gold',
    tags: ['奶盾辅助', '暴击', '高胜率'],
    effect: '提供暴击率，并使你的治疗与护盾可以暴击大幅提升回复量。',
    synergyNote: '索拉卡、琴女的核武器！一口W暴击奶直接把残血队友抬满。',
    itemPivot: { label: '暴击奶盾流', items: [6617, 6621, 3107], tip: '月石+黎明核心+救赎，稳定高频率群奶暴击。' },
    followUps: [
      { id: 'windspeaker', grade: 'S', reason: '暴击大奶+双抗增益，队友变不死战神。' },
      { id: 'wee_woo', grade: 'S', reason: '持续叠加奶盾增幅，数值彻底失控。' },
      { id: 'first_aid_kit', grade: 'A', reason: '稳扎稳打的白银回复放大。' }
    ],
    antiSynergies: [],
    bestChamps: ['Soraka', 'Sona', 'Lux', 'Morgana']
  },
  {
    id: 'bread_and_cheese',
    name: '面包和奶酪',
    alias: 'E技能极速/核心减CD',
    en: 'Bread and Cheese',
    tier: 'gold',
    tags: ['冷却急速', '万金油', '丢子'],
    effect: '为特定核心小技能（如Q/W/E系列面包卡）提供高达100~200的专属技能急速。',
    synergyNote: '对应英雄灵魂技能（如寒冰W、EZ Q、船长E、机器人Q、卡莎W、大树E、盖伦E）拿了直接起飞！',
    itemPivot: { label: '核心单技能流', items: [3118, 3158, 4629], tip: '搭配CD鞋和技能急速装备，实现一个技能按到对面崩溃。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '灵魂技能CD砍半+暴击，丢子流最爽配置。' },
      { id: 'magic_missile', grade: 'S', reason: '每2秒触发一次跟踪飞弹雨。' },
      { id: 'back_to_basics', grade: 'A', reason: '放弃大招把小技能输出叠到天花板。' },
      { id: 'archmage', grade: 'A', reason: '返还冷却进一步压榨空窗期。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Ashe', 'Blitzcrank', 'Kaisa', 'Maokai', 'Gangplank', 'Lux', 'Morgana', 'Varus', 'Jayce', 'Ziggs', 'Sona']
  },
  {
    id: 'overflow',
    name: '溢流',
    alias: '高蓝耗高增伤',
    en: 'Overflow',
    tier: 'gold',
    tags: ['蓝量转化', 'AP', '爆发'],
    effect: '技能法力值消耗提高，但根据最大法力值大幅提升技能伤害、治疗与护盾效果。',
    synergyNote: '瑞兹、卡萨丁、泽拉斯、琴女、EZ、大树等出女神泪/蓝量装的英雄绝配！',
    itemPivot: { label: '双蓝量大天使/魔宗', items: [3003, 3118, 6657], tip: '优先女神泪转大天使/魔宗，蓝越多伤害护盾越厚！' },
    followUps: [
      { id: 'blue_barrier', grade: 'S', reason: '高蓝耗直接转化为超厚蓝色护盾，又肉又痛！' },
      { id: 'mind_to_matter', grade: 'S', reason: '最大法力值同时转成血量+伤害，完美三吃！' },
      { id: 'archmage', grade: 'A', reason: '返还蓝耗解决空蓝尴尬。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '高增伤技能再乘暴击。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ryze', 'Ezreal', 'Sona', 'Xerath', 'Lux', 'Maokai', 'KogMaw', 'Ziggs', 'Ashe']
  },
  {
    id: 'armor_blast',
    name: '装甲冲击',
    alias: '护甲转爆发',
    en: 'Armor Blast',
    tier: 'gold',
    tags: ['坦克巨化', '爆发', '高胜率'],
    effect: '将你的护甲属性转化为高额爆发伤害，纯肉坦克也能打出秒C输出！',
    synergyNote: '4.0 版本坦克反杀神器！塞恩、塔姆、机器人、大树、盖伦叠冰心/反甲/日炎又肉又痛。',
    itemPivot: { label: '纯甲冰心反甲流', items: [3110, 3075, 3068], tip: '冰心+反甲+日炎叠加高护甲，伤害直追法师。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '体型血量双膨胀，突脸爆炸无人能挡。' },
      { id: 'celestial_body', grade: 'A', reason: '弥补血量底子，化身攻防一体Boss。' },
      { id: 'protein_shake', grade: 'A', reason: '护甲同时转成奶盾增幅，双倍收益！' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'TahmKench', 'Blitzcrank', 'Maokai', 'Garen', 'DrMundo', 'Trundle']
  },
  {
    id: 'wee_woo',
    name: '喂呜喂呜',
    alias: '急急小子/急救套装',
    en: 'Wee Woo Wee Woo',
    tier: 'gold',
    tags: ['奶盾辅助', '团队', '高胜率'],
    effect: '（原套装独立化）大幅增强治疗效果与护盾值，并提供团队机动支援能力。',
    synergyNote: '软辅/奶妈/琴女/护盾流高胜率核心卡！',
    itemPivot: { label: '月石流水奶盾流', items: [6617, 6616, 3504], tip: '奶盾频率越高，全队属性和移速越夸张。' },
    followUps: [
      { id: 'windspeaker', grade: 'S', reason: '治疗护盾附带双抗，团队坦度翻倍。' },
      { id: 'critical_healing', grade: 'S', reason: '暴击大奶量直接逆转团战。' },
      { id: 'dazzling_butterfly', grade: 'A', reason: '兼顾输出与超级续航。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sona', 'Soraka', 'Morgana', 'Lux']
  },
  {
    id: 'baron_hand',
    name: '男爵之手',
    alias: '高适应之力',
    en: 'Hand of Baron',
    tier: 'gold',
    tags: ['成长', '万金油', '推塔'],
    effect: '提供高额自适应之力（AD/AP）与强化兵线推送属性，大乱斗滚雪球神器。',
    synergyNote: '几乎所有输出英雄不知道选啥时的稳健高胜率答案。',
    itemPivot: { label: '常规核心输出流', items: [3089, 3031, 6655], tip: '直接叠加面板，顺风一波推平水晶。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'A', reason: '高适应之力乘暴击收益极稳。' },
      { id: 'eureka', grade: 'A', reason: 'AP英雄把面板直接换成急速。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Ashe', 'Lux', 'Ziggs', 'Jhin', 'Caitlyn', 'Kaisa', 'Varus', 'Brand']
  },
  {
    id: 'coin_rain',
    name: '哎哟，我的硬币！',
    alias: '原金币雨',
    en: "Yowch, My Coins!",
    tier: 'gold',
    tags: ['经济', '成长', '黑科技'],
    effect: '（原金币雨套装升级）通过战斗机制掉落硬币并拾取获取额外金币，快速成型六神装。',
    synergyNote: '前期节奏神卡！早成型一个大件直接形成装备碾压。',
    itemPivot: { label: '高价大核三件套', items: [3089, 3031, 3084], tip: '比别人早3分钟掏出大帽/无尽/心之钢直接平推！' },
    followUps: [
      { id: 'high_roller', grade: 'S', reason: '金币+锻造器双发育，面板全房最高。' },
      { id: 'crown_weight', grade: 'A', reason: '提前买核心装疯狂滚雪球叠层。' }
    ],
    antiSynergies: [],
    bestChamps: ['Gangplank', 'Ezreal', 'Kaisa', 'Vayne', 'Vladimir', 'Sion', 'Ashe', 'KogMaw']
  },
  {
    id: 'third_time_harm',
    name: '三次成伤',
    alias: '三环真伤',
    en: "Third Time's the Harm",
    tier: 'gold',
    tags: ['普攻特效', '打坦', '爆发'],
    effect: '每第三次攻击或特效命中触发额外高额真实伤害。',
    synergyNote: '薇恩、大嘴、卡莎、卢锡安、厄加特配【虚幻武器】或【双刀流】融化前排！',
    itemPivot: { label: '攻速特效流', items: [3124, 6672, 3153], tip: '羊刀让三环触发速度暴涨。' },
    followUps: [
      { id: 'ethereal_weapon', grade: 'S', reason: '技能命中也能极速叠出三环真伤。' },
      { id: 'dual_wield', grade: 'S', reason: '双刀流两下就打出三环爆炸！' },
      { id: 'tap_dancer', grade: 'A', reason: '极限攻速疯狂跳真伤数字。' }
    ],
    antiSynergies: [],
    bestChamps: ['Vayne', 'KogMaw', 'Kaisa', 'Lucian', 'Urgot', 'Twitch', 'Trundle']
  },
  {
    id: 'bonk',
    name: '邦！(BONK!)',
    alias: '强化普攻溅射',
    en: 'BONK!',
    tier: 'gold',
    tags: ['技能海克斯', '爆发', '战士'],
    effect: '被强化的普攻或指定技能命中时，对目标与周围敌人造成额外范围溅射爆发。',
    synergyNote: '新版本高人气黄金强化，契合EZ Q、船长Q、盖伦Q、巨魔Q、机器人E等。',
    itemPivot: { label: '咒刃强化流', items: [3078, 3508, 3748], tip: '三相/吸蓝刀/巫妖联动，一发强化技能砸半管血！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'A', reason: '叠加技能/普攻爆发数字。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '全面触发溅射与攻击特效。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Gangplank', 'Garen', 'Trundle', 'Blitzcrank', 'Jhin']
  },
  {
    id: 'ice_cold',
    name: '冰寒',
    alias: '极致减速',
    en: 'Ice Cold',
    tier: 'gold',
    tags: ['控制', '丢子', '功能'],
    effect: '大幅增强你的减速效果并增加额外减速幅度。',
    synergyNote: 'AP寒冰（无限W+R）、女枪E、大树E、冰杖火男/莫甘娜/兰博拿到能让对面原地罚站！',
    itemPivot: { label: '冰杖面具折磨流', items: [3116, 6653, 4005], tip: '配合冰杖或自带减速技能，恶心程度拉满。' },
    followUps: [
      { id: 'infernal_conduit', grade: 'S', reason: '减速把敌人定在火里疯狂叠加灼烧减CD。' },
      { id: 'magic_missile', grade: 'A', reason: '减速让飞弹和后续技能百发百中。' },
      { id: 'vulnerable', grade: 'A', reason: '冰杖面具持续烫暴击。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ashe', 'MissFortune', 'Maokai', 'Brand', 'Morgana', 'Rumble', 'Teemo']
  },
  {
    id: 'lightning_strikes',
    name: '闪电打击',
    alias: '攻速附伤',
    en: 'Lightning Strikes',
    tier: 'gold',
    tags: ['普攻特效', '攻速', 'ADC'],
    effect: '大幅提升总攻速，并在攻速达标后让普攻附带额外魔法闪电伤害。',
    synergyNote: '特效流ADC与巨魔/厄加特/亚索的黄金核心。',
    itemPivot: { label: '高攻速特效流', items: [3153, 3124, 3091], tip: '配合破败、智慧末刃与羊刀吃满附伤。' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '双倍触发闪电附伤！' },
      { id: 'tap_dancer', grade: 'S', reason: '轻松达成附伤阈值，输出爆炸。' },
      { id: 'mystic_punch', grade: 'A', reason: '高攻速疯狂刷新技能CD。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '攻速锁死会导致闪电打击附伤很难达标！' }
    ],
    bestChamps: ['Vayne', 'KogMaw', 'Twitch', 'Kaisa', 'Ashe', 'Trundle', 'Yasuo', 'Urgot']
  },
  {
    id: 'spell_crit_cast',
    name: '暴击施法',
    alias: '暴击转急速',
    en: 'Crit to Haste',
    tier: 'gold',
    tags: ['暴击', '冷却急速', 'AD'],
    effect: '将暴击几率按比例转化为高额技能急速，并可补充暴击属性。',
    synergyNote: '船长、亚索、卢锡安、女警、烬、莎弥拉、EZ暴击流神级润滑剂！',
    itemPivot: { label: '纯暴击技能流', items: [3508, 3031, 6676], tip: '叠满暴击不仅伤害爆炸，技能冷却也砍掉一半。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '暴击率同时赋能暴击技能+急速！' },
      { id: 'big_shot', grade: 'S', reason: '暴击伤害拉满，一发致命。' },
      { id: 'back_to_basics', grade: 'A', reason: '船长小技能极速连桶神器。' }
    ],
    antiSynergies: [],
    bestChamps: ['Gangplank', 'Lucian', 'Caitlyn', 'Jhin', 'Yasuo', 'Samira', 'Ezreal']
  },
  {
    id: 'sonic_aria',
    name: '咏叹奏鸣',
    alias: '加速回复隐藏超模',
    en: 'Aria / Sonic Resonance',
    tier: 'gold',
    tags: ['奶盾辅助', '移速', '高胜率'],
    effect: '强化治疗护盾并附带群体移速加成，手感丝滑的隐藏超模黄金卡。',
    synergyNote: '琴女、索拉卡等软辅极其契合，拉扯和续航双S级。',
    itemPivot: { label: '功能加速奶盾流', items: [6617, 6616, 6621], tip: '配流水法杖全队化身跑男。' },
    followUps: [
      { id: 'windspeaker', grade: 'S', reason: '加双抗+加移速+奶量，完美辅助模板。' },
      { id: 'critical_healing', grade: 'A', reason: '抬血效率再翻倍。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sona', 'Soraka', 'Morgana', 'Lux']
  },
  {
    id: 'quest_power',
    name: '力量追寻',
    alias: '任务海克斯·技能+30%',
    en: 'Quest: Power Pursuit',
    tier: 'gold',
    tags: ['任务海克斯', '爆发', '技能强化'],
    effect: '【任务海克斯】使用指定核心技能命中敌方英雄10次后，该技能永久获得+30%巨额伤害！',
    synergyNote: '丢子流神卡！EZ Q/W、寒冰W、泽拉斯Q、拉克丝E、卡莎W几秒就能做完任务白拿30%独立增伤。',
    itemPivot: { label: '强化主技能爆发流', items: [3118, 4645, 3089], tip: '专注强化该技能的冷却和法强/穿甲。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '+30%独立伤害再乘140%暴击！' },
      { id: 'bread_and_cheese', grade: 'S', reason: '主力技能冷却砍半，每秒都在丢增伤炮。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Ashe', 'Kaisa', 'Xerath', 'Lux', 'Varus', 'Jayce', 'Ziggs', 'Gangplank']
  },
  {
    id: 'overloaded',
    name: '过载',
    alias: '蓝量重置循环',
    en: 'Overloaded',
    tier: 'gold',
    tags: ['蓝量转化', '冷却急速', 'AP'],
    effect: '配合高额蓝量/技能重置机制，持续释放技能形成夸张的法术输出循环。',
    synergyNote: '瑞兹、EZ、琴女、泽拉斯、卡莎与【由心及物】/【溢流】绝配。',
    itemPivot: { label: '高蓝量法强流', items: [3003, 6657, 3118], tip: '大天使+时光确保蓝池深不见底。' },
    followUps: [
      { id: 'mind_to_matter', grade: 'S', reason: '蓝量转生命值，站撸不断技能。' },
      { id: 'overflow', grade: 'S', reason: '蓝量转化伤害爆炸，联动极强。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ryze', 'Ezreal', 'Sona', 'Xerath', 'Kaisa', 'Ziggs']
  },
  {
    id: 'fast_feet',
    name: '快步',
    alias: '机动拉扯',
    en: 'Light Footed',
    tier: 'gold',
    tags: ['移速', '拉扯', '万金油'],
    effect: '（26.12 调整至黄金阶）提供极高机动性与拉扯移速，大幅提高躲技能与追击能力。',
    synergyNote: '几乎所有缺位移的丢子/ADC/战士（寒冰、烬、火男、盖伦、塞恩）拿到手感提升几个档次。',
    itemPivot: { label: '灵活输出流', items: [3009, 4629, 3142], tip: '移速拉满让对面非指向技能完全打不中。' },
    followUps: [
      { id: 'tap_dancer', grade: 'A', reason: '移速直接转攻速，拉扯输出一体。' },
      { id: 'giant_slayer', grade: 'A', reason: '风筝融化敌方前排。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ashe', 'Jhin', 'Brand', 'Garen', 'Sion', 'Xerath', 'Caitlyn', 'MissFortune']
  },

  // ============== 白银阶 (Silver) ==============
  {
    id: 'mind_to_matter',
    name: '由心及物',
    alias: '蓝量转血量',
    en: 'Mind to Matter',
    tier: 'silver',
    tags: ['蓝量转化', '生命值', '万金油'],
    effect: '获得相当于你最大法力值 50% 的额外最大生命值！',
    synergyNote: '白银阶超级神卡！出女神泪/大天使/残疫/冰心/时光的英雄白嫖上千血量，秒变法坦。',
    itemPivot: { label: '法力转血法坦流', items: [3003, 6657, 3110], tip: '大天使/魔宗/时光/冰心/末日寒冬收益全部翻倍！' },
    followUps: [
      { id: 'overflow', grade: 'S', reason: '最大法力值同时加血量和技能伤害，白银+黄金天胡！' },
      { id: 'blue_barrier', grade: 'S', reason: '花蓝就能套大盾，坦度堪比前排。' },
      { id: 'goliath', grade: 'A', reason: '百分比血量乘区放大蓝量转换的血池。' },
      { id: 'eureka', grade: 'A', reason: '法强高+血量厚，能抗能丢。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ryze', 'Ezreal', 'Blitzcrank', 'Maokai', 'Sona', 'Xerath', 'Lux', 'Swain', 'Sion', 'Brand', 'Ashe', 'KogMaw']
  },
  {
    id: 'stackosaurus',
    name: '叠角龙',
    alias: '层数翻倍',
    en: 'Stackosaurus Rex',
    tier: 'silver',
    tags: ['成长', '黑科技', 'S级白银'],
    effect: '（原套装独立化）每当你获得技能、强化符文或装备的永久层数时，额外获得更多层数！',
    synergyNote: '塞恩/心之钢/物法皆修/王冠之重/邪恶超凡的终极挂件，白银阶天花板之一！',
    itemPivot: { label: '叠层成长神装流', items: [3084, 6697, 3004], tip: '必配心之钢/狂妄/女神泪等可叠加装备。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '心之钢叠层飞速暴涨，血量直接上万。' },
      { id: 'master_of_duality', grade: 'S', reason: '双属性叠加飞快滚雪球。' },
      { id: 'crown_weight', grade: 'S', reason: '属性膨胀速度全房第一。' },
      { id: 'steel_your_heart', grade: 'S', reason: '白银双神叠钢组合，对面绝望！' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Swain', 'Vladimir', 'Ezreal', 'Kaisa']
  },
  {
    id: 'steel_your_heart',
    name: '钢化你心',
    alias: '心之钢强化',
    en: 'Steel Your Heart',
    tier: 'silver',
    tags: ['坦克巨化', '生命值', '装备特效'],
    effect: '大幅提升【心之钢】的叠加任务效率与触发层数加成（坦克必抢白银神卡）。',
    synergyNote: '只要你是塞恩/蒙多/塔姆/大树/机器人，看到这张无脑拿，第一件裸心之钢！',
    itemPivot: { label: '无脑裸心之钢', items: [3084, 3748, 3065], tip: '开局直接合成心之钢狂敲层数，配合巨九变身秒人肉山！' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '心之钢血量再乘百分比体型血量加成。' },
      { id: 'apex_inventor', grade: 'S', reason: '心之钢CD减半，一次团战敲满全队！' },
      { id: 'stackosaurus', grade: 'S', reason: '叠层数量再翻倍，血量数字破纪录。' },
      { id: 'armor_blast', grade: 'A', reason: '后期补甲变成又能抗又能秒的怪物。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Blitzcrank', 'Trundle', 'Garen']
  },
  {
    id: 'tank_engine',
    name: '坦克引擎',
    alias: '击杀叠血体型',
    en: 'Tank Engine',
    tier: 'silver',
    tags: ['坦克巨化', '成长', '生命值'],
    effect: '每次参与击杀获得永久最大生命值与体型叠加，滚雪球极快。',
    synergyNote: '大乱斗全程都在打架，坦克引擎比很多黄金/棱彩卡还要强！',
    itemPivot: { label: '团战叠血肉装', items: [3084, 2502, 3748], tip: '混助攻就能无限叠血，配巨九越打越痛。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '双成长叠血，中期直接堵住半条线。' },
      { id: 'celestial_body', grade: 'A', reason: '前期肉度拉满更容易混满助攻。' },
      { id: 'protein_shake', grade: 'A', reason: '配合高额回复站桩不倒。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Blitzcrank', 'Garen', 'Trundle', 'Swain']
  },
  {
    id: 'blue_barrier',
    name: '蓝色屏障',
    alias: '耗蓝套盾',
    en: 'Blue Barrier',
    tier: 'silver',
    tags: ['保命', '蓝量转化', '高胜率'],
    effect: '消耗法力值或触发特定条件时获得蓝色护盾，完美克制刺客秒杀。',
    synergyNote: '白银阶万金油高胜率神卡！与【溢流】、【由心及物】形成铁三角。',
    itemPivot: { label: '蓝量护盾流', items: [3003, 3118, 3110], tip: '高蓝耗反而变成无限护盾。' },
    followUps: [
      { id: 'overflow', grade: 'S', reason: '蓝耗越高盾越厚+伤害越高！' },
      { id: 'mind_to_matter', grade: 'S', reason: '蓝量转血+转盾，脆皮变法坦。' },
      { id: 'overloaded', grade: 'A', reason: '高频施法全程自带白盾。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ryze', 'Sona', 'Ezreal', 'Lux', 'Xerath', 'Maokai', 'Blitzcrank', 'Brand', 'Ashe']
  },
  {
    id: 'protein_shake',
    name: '蛋白粉奶昔',
    alias: '双抗转治疗护盾',
    en: 'Protein Shake',
    tier: 'silver',
    tags: ['坦克巨化', '生命值', '回复'],
    effect: '根据你的护甲与魔抗提供巨额治疗效果与护盾强度加成。',
    synergyNote: '蒙多、大树、塞恩、塔姆、乌鸦、吸血鬼等回血战士/坦克的白银神卡。',
    itemPivot: { label: '双抗吸血回复流', items: [3065, 2502, 3075], tip: '振奋+无终恨意，团战越打血越多。' },
    followUps: [
      { id: 'armor_blast', grade: 'S', reason: '叠双抗同时加伤害和奶量，收益爆炸。' },
      { id: 'goliath', grade: 'S', reason: '大血池配合超高治疗增幅根本打不动。' },
      { id: 'windspeaker', grade: 'A', reason: '辅助同样可用来放大奶盾。' }
    ],
    antiSynergies: [],
    bestChamps: ['DrMundo', 'Maokai', 'TahmKench', 'Sion', 'Trundle', 'Swain', 'Vladimir', 'Garen']
  },
  {
    id: 'upgrade_immolate',
    name: '升级：献祭',
    alias: '强化日炎',
    en: 'Upgrade: Immolate',
    tier: 'silver',
    tags: ['坦克巨化', '持续伤害', '装备特效'],
    effect: '强化日炎/献祭类装备效果，提高范围灼烧伤害并提供额外经济/层数收益。',
    synergyNote: '白银阶胜率常客！坦克和重装战士前期过渡推线烧烤神器。',
    itemPivot: { label: '烧烤日炎流', items: [3068, 2502, 3084], tip: '早出日炎贴脸持续烫血。' },
    followUps: [
      { id: 'vulnerable', grade: 'S', reason: '让升级后的献祭灼烧可以暴击！' },
      { id: 'goliath', grade: 'A', reason: '体型越大灼烧范围和伤害越高。' },
      { id: 'apex_inventor', grade: 'A', reason: '配合无终恨意形成持续伤害回复圈。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Trundle', 'Garen', 'Blitzcrank']
  },
  {
    id: 'snowday',
    name: '下雪天',
    alias: '无限雪球',
    en: 'Snowday',
    tier: 'silver',
    tags: ['控制', '黑科技', '整活'],
    effect: '（原套装独立化）使大乱斗专属雪球获得+100技能急速且伤害大幅翻倍！',
    synergyNote: '开团战士/坦克/刺客的快乐源泉！塞恩、机器人、大树、派克、劫几秒一个高伤雪球。',
    itemPivot: { label: '雪球开团压制流', items: [3084, 3068, 3742], tip: '有肉装支撑想飞就飞，对面一直被雪球砸到怀疑人生。' },
    followUps: [
      { id: 'cant_touch_this', grade: 'A', reason: '雪球飞脸开大直接无敌帧耍赖。' },
      { id: 'goliath', grade: 'A', reason: '大块头飞雪球砸进去根本死不掉。' }
    ],
    antiSynergies: [],
    bestChamps: ['Sion', 'Blitzcrank', 'Maokai', 'Pyke', 'Garen', 'Trundle', 'TahmKench']
  },
  {
    id: 'slime_time',
    name: '史莱姆时间',
    alias: '回血黏液',
    en: 'Slime Time',
    tier: 'silver',
    tags: ['回复', '坦克巨化', '高胜率'],
    effect: '周期性在附近生成可拾取的回血黏液（或附带持续恢复效果），大乱斗白银高胜率卡。',
    synergyNote: '对线期和阵地战极度赖皮，前排/法坦/战士拿了不用回家就能一直打。',
    itemPivot: { label: '持续阵地续航流', items: [3065, 3083, 2502], tip: '配合振奋盔甲放大每一次回血。' },
    followUps: [
      { id: 'protein_shake', grade: 'A', reason: '大幅提升回血总量。' },
      { id: 'goliath', grade: 'A', reason: '高血量下回复百分比极为恐怖。' }
    ],
    antiSynergies: [],
    bestChamps: ['DrMundo', 'Sion', 'Maokai', 'TahmKench', 'Trundle', 'Garen', 'Swain', 'Vladimir']
  },
  {
    id: 'mad_scientist',
    name: '科学狂人',
    alias: '体型变化狂暴',
    en: 'Mad Scientist',
    tier: 'silver',
    tags: ['黑科技', '成长', '高胜率'],
    effect: '周期性在变大（高血高AD/AP）与变小（高移速高急速）之间切换，综合收益极高。',
    synergyNote: '白银阶隐藏超模卡，数值给得非常大方，战士/坦克/法师都能爽玩。',
    itemPivot: { label: '全面均衡战士/法师流', items: [3078, 3118, 3084], tip: '变大进场打爆发，变小拉扯丢技能。' },
    followUps: [
      { id: 'goliath', grade: 'A', reason: '变大阶段面板恐怖到看不懂。' },
      { id: 'eureka', grade: 'A', reason: 'AP拉高配合变小阶段极速拉满。' }
    ],
    antiSynergies: [],
    bestChamps: ['DrMundo', 'Trundle', 'Garen', 'Vladimir', 'Swain', 'Ezreal', 'Graves', 'Urgot']
  },
  {
    id: 'first_aid_kit',
    name: '急救用具',
    alias: '治疗护盾加成',
    en: 'First-Aid Kit',
    tier: 'silver',
    tags: ['奶盾辅助', '回复', '万金油'],
    effect: '直接提供基础的治疗与护盾强度加成，简单纯粹高效率。',
    synergyNote: '软辅/吸血战士（琴女、索拉卡、吸血鬼、蒙多、大树）极佳的白银补强卡。',
    itemPivot: { label: '治疗护盾流', items: [6617, 6621, 3065], tip: '稳定放大一切回血和盾量。' },
    followUps: [
      { id: 'windspeaker', grade: 'S', reason: '白银+棱彩双核心辅助搭配。' },
      { id: 'critical_healing', grade: 'S', reason: '把基础奶盾放大成暴击神奶。' }
    ],
    antiSynergies: [],
    bestChamps: ['Soraka', 'Sona', 'Vladimir', 'DrMundo', 'Maokai', 'Morgana', 'Lux']
  },
  {
    id: 'soul_eater',
    name: '吞噬灵魂',
    alias: '击杀回血',
    en: 'Soul Siphon',
    tier: 'silver',
    tags: ['回复', '刺客', '战士'],
    effect: '击杀或参与击杀/暴击回复可观生命值，提升收割连战能力。',
    synergyNote: '亚索、莎弥拉、劫、卡特、派克、男枪等连续收割英雄极佳白银卡。',
    itemPivot: { label: '暴击吸血流', items: [6673, 3072, 3031], tip: '收割续航不断档，团战越残越猛。' },
    followUps: [
      { id: 'cant_touch_this', grade: 'A', reason: '免疫+回血，残血也能反杀全场。' },
      { id: 'big_shot', grade: 'A', reason: '提高暴击收割效率。' }
    ],
    antiSynergies: [],
    bestChamps: ['Yasuo', 'Samira', 'Katarina', 'Pyke', 'Zed', 'Graves', 'Vayne', 'Garen']
  },
  {
    id: 'adaptive_defense',
    name: '自适应防护',
    alias: '技能叠双抗',
    en: 'Adaptive Defense',
    tier: 'silver',
    tags: ['技能海克斯', '保命', '坦克巨化'],
    effect: '使用指定技能命中敌方英雄时，根据所受/造成类型叠加护甲或魔抗。',
    synergyNote: '新版本实用型白银技能海克斯，前排法坦和短CD战士非常好用。',
    itemPivot: { label: '半肉阵地战流', items: [3065, 3075, 2502], tip: '技能打得越频双抗叠得越稳。' },
    followUps: [
      { id: 'protein_shake', grade: 'S', reason: '叠出来的双抗直接转化为高额奶盾强度！' },
      { id: 'armor_blast', grade: 'A', reason: '高护甲转化为爆发输出。' }
    ],
    antiSynergies: [],
    bestChamps: ['Swain', 'Maokai', 'Sion', 'DrMundo', 'Trundle', 'Blitzcrank', 'Garen', 'Ryze']
  },
  {
    id: 'spin_to_win',
    name: '旋转致胜',
    alias: '转圈增伤急速',
    en: 'Spin to Win',
    tier: 'silver',
    tags: ['黑科技', '战士', '爆发'],
    effect: '大幅强化旋转类技能的伤害与技能急速（盖伦E、莎弥拉R、卡特R、乌鸦/蒙多等）。',
    synergyNote: '盖伦、莎弥拉、卡特看到这张白银卡直接笑醒，性价比远超普通黄金卡！',
    itemPivot: { label: '暴击/特效转圈流', items: [3078, 3031, 6676], tip: '盖伦/莎弥拉/卡特直接转进人群清屏。' },
    followUps: [
      { id: 'bouncing_bees', grade: 'S', reason: '旋转高频触发弹跳蜜蜂，满屏黄蜂爆炸！' },
      { id: 'one_by_one', grade: 'S', reason: '盖伦攻速全转AD，一秒转死坦克！' },
      { id: 'cant_touch_this', grade: 'S', reason: '莎弥拉大招转圈全程无敌帧。' }
    ],
    antiSynergies: [],
    bestChamps: ['Garen', 'Samira', 'Katarina', 'Urgot']
  },
  {
    id: 'shrink_ray',
    name: '缩小射线',
    alias: '缩小敌人降伤',
    en: 'Shrink Ray',
    tier: 'silver',
    tags: ['控制', '打坦', '保命'],
    effect: '攻击会缩小敌人并降低其造成的伤害，克制敌方突进战士和核心C位。',
    synergyNote: '辅助和风筝射手非常讨喜的白银功能卡，对面刺客直接变小人打不动人。',
    itemPivot: { label: '风筝功能流', items: [3116, 3085, 6617], tip: '搭配多目标攻击让敌方全队缩水降伤！' },
    followUps: [
      { id: 'dual_wield', grade: 'A', reason: '多重攻击让对面全员降伤。' },
      { id: 'windspeaker', grade: 'A', reason: '团队减伤+加双抗，己方硬度拉满。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ashe', 'Sona', 'Soraka', 'Vayne', 'MissFortune', 'KogMaw']
  },

  // ============== OP.GG 16.24 新增热门实测强化 ==============
  {
    id: 'infinite_recursion_opgg',
    name: '无限循环往复',
    alias: '无限急速/击杀叠CD',
    en: 'Infinite Recursion (Haste)',
    tier: 'prismatic',
    tags: ['冷却急速', 'AP', 'OP.GG热门'],
    effect: '获得 60 技能急速，外加每次参与击杀额外获得 3 技能急速（OP.GG 16.24 前 5 棱彩）。',
    synergyNote: '死歌、杰斯、提莫、星籁歌姬、莫甘娜、EZ、船长极爱！打架越多CD越短。',
    itemPivot: { label: '极限冷却轰炸流', items: [3118, 6653, 3158], tip: '配合高基础技能急速装把技能压到无缝衔接。' },
    followUps: [
      { id: 'eureka', grade: 'S', reason: '双急速叠加，后期轻松突破 200+ 技能急速。' },
      { id: 'recursion_gold', grade: 'S', reason: '再叠 60 急速，真正实现无限火力。' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '高频技能全部暴击清场。' }
    ],
    antiSynergies: [],
    bestChamps: ['Karthus', 'Jayce', 'Teemo', 'Seraphine', 'Morgana', 'Ezreal', 'Gangplank', 'Kaisa', 'Maokai', 'TwistedFate']
  },
  {
    id: 'echo_cast',
    name: '回响施放',
    alias: '双重施法',
    en: 'Echo Cast',
    tier: 'prismatic',
    tags: ['冷却急速', 'AP', 'OP.GG热门'],
    effect: '卡牌大师 #1 排名 S 级核心棱彩，强化高频施法与技能连发收益。',
    synergyNote: 'OP.GG 16.24 卡牌大师最优选棱彩之一，搭配【反冲】【老练狙神】【珠光护手】瞬间融化对手。',
    itemPivot: { label: '高频施法巫妖流', items: [6655, 3100, 3094], tip: '卢登+巫妖+火炮，远程黄牌接双Q秒脆皮。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '连发技能全部吃暴击收益。' },
      { id: 'eureka', grade: 'A', reason: 'AP 转急速继续压缩施法空窗。' }
    ],
    antiSynergies: [],
    bestChamps: ['TwistedFate', 'Ezreal', 'Lux', 'Xerath', 'Ryze']
  },
  {
    id: 'colossus_courage',
    name: '巨像的勇气',
    alias: '控人套巨盾',
    en: 'Courage of the Colossus',
    tier: 'prismatic',
    tags: ['坦克巨化', '保命', 'OP.GG热门'],
    effect: '定身敌方英雄时获得巨额护盾（茂凯、牛头、泰坦、加里奥、塞恩核心 S 级棱彩）。',
    synergyNote: 'OP.GG 16.24 茂凯第一推荐棱彩！W/Q/R 每次控人都能白嫖超厚护盾，打不死的小强。',
    itemPivot: { label: '控制开团纯肉流', items: [3119, 3065, 2502], tip: '末日寒冬+巨像双护盾叠加，配合振奋放大护盾量。' },
    followUps: [
      { id: 'tank_engine', grade: 'S', reason: '护盾+叠血越来越肉。' },
      { id: 'protein_shake', grade: 'S', reason: '双抗大幅放大巨像护盾厚度。' },
      { id: 'goliath', grade: 'A', reason: '血量乘区让护盾更离谱。' }
    ],
    antiSynergies: [],
    bestChamps: ['Maokai', 'Alistar', 'Galio', 'Sion', 'Sett', 'TahmKench', 'Blitzcrank']
  },
  {
    id: 'biggest_snowball',
    name: '史上最大雪球',
    alias: '穿兵巨型雪球',
    en: 'Biggest Snowball Ever',
    tier: 'prismatic',
    tags: ['控制', '黑科技', 'OP.GG热门'],
    effect: '雪球获得 100 技能急速，体积大幅变大且可穿透小兵，命中造成减速、击飞与额外伤害（OP.GG 16.24）。',
    synergyNote: '开团与整活神器！机器人、茂凯、牛头、加里奥、塞恩、塔姆穿兵必中开团！',
    itemPivot: { label: '雪球强开肉装流', items: [3084, 3119, 2502], tip: '雪球砸中接控制触发末日寒冬与巨像护盾。' },
    followUps: [
      { id: 'colossus_courage', grade: 'S', reason: '雪球击飞直接触发巨像护盾！' },
      { id: 'cant_touch_this', grade: 'A', reason: '雪球进场开大无敌帧零风险。' }
    ],
    antiSynergies: [],
    bestChamps: ['Maokai', 'Alistar', 'Galio', 'Blitzcrank', 'TahmKench', 'Sion', 'Sett', 'Zoe']
  },
  {
    id: 'scope_prismatic',
    name: '最万用的瞄准镜',
    alias: '巨幅加射程',
    en: 'Scope for Every Occasion',
    tier: 'prismatic',
    tags: ['丢子', 'ADC', 'OP.GG热门'],
    effect: '获得巨幅额外攻击距离（OP.GG 16.24 烬/女警/寒冰/薇恩/卡牌核心棱彩）。',
    synergyNote: '超远距离白嫖点人！配合寒冰双刀流、卡牌火炮黄牌、薇恩三环对面摸都摸不到。',
    itemPivot: { label: '超远射程点杀流', items: [3094, 3085, 3031], tip: '叠疾射火炮/飓风把射程优势拉到极致。' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '超远距离双发特效折磨到对面崩溃。' },
      { id: 'tap_dancer', grade: 'A', reason: '移速攻速拉满无限风筝。' }
    ],
    antiSynergies: [
      { id: 'draw_your_sword', reason: '变近战直接废掉加射程优势！' }
    ],
    bestChamps: ['Ashe', 'Caitlyn', 'Jhin', 'Vayne', 'TwistedFate', 'Kayle', 'KogMaw']
  },
  {
    id: 'wooglet_witchcap',
    name: '沃格勒特的巫师帽',
    alias: '金身大帽二合一',
    en: "Wooglet's Witchcap",
    tier: 'prismatic',
    tags: ['AP', '保命', 'OP.GG热门'],
    effect: '任务合成大帽+金身二合一神装，同时拉满法强与保命主动！',
    synergyNote: '卡牌、卡莎、维克托、狐狸、艾克、吸血鬼大核神卡，省出一个格子多出一件神装！',
    itemPivot: { label: '极限法强核爆流', items: [6655, 4645, 3135], tip: '直接补满法穿与爆发装，少花钱多一件神装。' },
    followUps: [
      { id: 'eureka', grade: 'S', reason: '超模法强转化海量技能急速。' },
      { id: 'jeweled_gauntlet', grade: 'S', reason: '超高法强拉高暴击率与技能爆发。' }
    ],
    antiSynergies: [],
    bestChamps: ['TwistedFate', 'Kaisa', 'Viktor', 'Ahri', 'Ekko', 'Vladimir', 'Xerath', 'Lux']
  },
  {
    id: 'chaos_transmute',
    name: '质变：混沌',
    alias: '白嫖2张随机卡',
    en: 'Transmute: Chaos',
    tier: 'prismatic',
    tags: ['黑科技', '整活', 'OP.GG热门'],
    effect: '直接随机获得 2 个强化符文（欧皇血赚多一张卡，OP.GG 16.24 前 15）。',
    synergyNote: '快乐玩家最爱！多一张卡位天然拉开上限，杰斯/塔姆/泽拉斯/船长/烬高登场。',
    itemPivot: { label: '随机应变流', items: [3089, 3031, 3084], tip: '开出什么联动就顺势转什么流派！' },
    followUps: [
      { id: 'high_roller', grade: 'A', reason: '把赌狗欧皇快乐贯彻到底。' }
    ],
    antiSynergies: [],
    bestChamps: ['Jayce', 'TahmKench', 'Xerath', 'Gangplank', 'Jhin', 'Ezreal']
  },
  {
    id: 'recursion_gold',
    name: '循环往复',
    alias: '直接+60技能急速',
    en: 'Recursion',
    tier: 'gold',
    tags: ['冷却急速', '万金油', 'OP.GG热门'],
    effect: '直接获得 60 技能急速（OP.GG 16.24 黄金阶 S/A 级万金油）。',
    synergyNote: '几乎所有丢子、法师、战士、坦克、辅助都爱拿的黄金神卡！EZ/船长/寒冰/卡莎/茂凯/提莫全能用。',
    itemPivot: { label: '高频技能循环流', items: [3118, 3158, 4629], tip: '前期 60 急速直接让你体验小无限火力。' },
    followUps: [
      { id: 'infinite_recursion_opgg', grade: 'S', reason: '再加 60+ 急速直接把冷却压穿。' },
      { id: 'jeweled_gauntlet', grade: 'S', reason: '丢得又快又暴击！' },
      { id: 'magic_missile', grade: 'A', reason: '短CD疯狂触发飞弹雨。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Ashe', 'Gangplank', 'Kaisa', 'Maokai', 'Teemo', 'Karthus', 'Jayce', 'Morgana', 'Brand', 'TwistedFate', 'Sona']
  },
  {
    id: 'jeweled_bracelet',
    name: '珠光手镯',
    alias: '小珠光/黄金法爆',
    en: 'Jeweled Bracelet',
    tier: 'gold',
    tags: ['技能暴击', '爆发', 'OP.GG热门'],
    effect: 'OP.GG 16.24 黄金阶 S 级技能暴击系强化，EZ 与船长黄金位最优选之一！',
    synergyNote: '刷不到棱彩【珠光护手】时的黄金神级平替，拿到了照样爽玩技能暴击。',
    itemPivot: { label: '暴击/法爆流', items: [3118, 4645, 3089], tip: '船长补无尽收集者，EZ 走法爆或双修。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '大小珠光体系叠满暴击爆发！' },
      { id: 'vulnerable', grade: 'S', reason: '持续伤害与装备伤害一并暴击。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Gangplank', 'Brand', 'Lux', 'Xerath', 'Kaisa']
  },
  {
    id: 'beat_drop',
    name: '鼓声暴起 低音轰鸣',
    alias: '技能接平A加速附伤',
    en: 'Beat Drop Bass Blast',
    tier: 'gold',
    tags: ['普攻特效', '爆发', 'OP.GG热门'],
    effect: '施放技能后下次普攻更快，造成额外魔法伤害并提供衰减移速（OP.GG 16.24 黄金 S 级）。',
    synergyNote: 'EZ、船长、烬、卢锡安、薇恩、卡莎、卡牌技能衔接平A神级黄金卡！',
    itemPivot: { label: '咒刃技能A流', items: [3078, 3508, 3100], tip: '三相/吸蓝刀/巫妖完美同步节奏。' },
    followUps: [
      { id: 'purist_caster', grade: 'S', reason: '寒冰套路②：200% 攻速直转 130 点技能急速，冲 500 满 CD ≈ 4秒一大！' },
      { id: 'buzzing_monster', grade: 'S', reason: '双攻速转急速引擎叠满，轻松 4 秒一发水晶箭。' },
      { id: 'ethereal_weapon', grade: 'A', reason: '技能与普攻双向触发特效。' },
      { id: 'bouncing_bees', grade: 'A', reason: '技能后平A同时放蜜蜂+音爆！' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'Gangplank', 'Jhin', 'Lucian', 'Vayne', 'TwistedFate', 'Kaisa']
  },
  {
    id: 'empower_gold',
    name: '强化!',
    alias: 'OP.GG 黄金S级',
    en: 'Empower!',
    tier: 'gold',
    tags: ['爆发', '万金油', 'OP.GG热门'],
    effect: 'OP.GG 16.24 黄金阶第 1 名 S 级泛用强化，高额增幅输出能力。',
    synergyNote: '探险家、女枪、女警、卢锡安、提莫、卡莎、茂凯、卡牌在 OP.GG 均高排名推荐。',
    itemPivot: { label: '主流核心输出流', items: [3078, 3031, 3089], tip: '顺着英雄主流装无脑放大数值。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'A', reason: '进一步叠加暴击乘区。' },
      { id: 'recursion_gold', grade: 'A', reason: '冷却拉快提高触发频率。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ezreal', 'MissFortune', 'Caitlyn', 'Lucian', 'Teemo', 'Kaisa', 'Maokai', 'TwistedFate']
  },
  {
    id: 'tiny_bees',
    name: '小蜜蜂！！！',
    alias: '技能放爆炸蜂巢',
    en: 'Little Bees!!!',
    tier: 'gold',
    tags: ['丢子', 'AP', 'OP.GG热门'],
    effect: '命中敌方英雄的技能发射爆炸小蜜蜂巢穴，造成魔法伤害与减速并附带攻击特效（OP.GG 16.24）。',
    synergyNote: '提莫、莫甘娜、火男、卡莎、女枪、EZ、船长、卡牌黄金阶 S 级神器！',
    itemPivot: { label: '高频技能特效流', items: [3118, 6653, 3115], tip: '面具/纳什配合蜜蜂爆炸特效拉满。' },
    followUps: [
      { id: 'mystic_punch', grade: 'S', reason: '寒冰套路⑤：小蜜蜂命中单体 -5s / 三人 -15s 大招CD，配电刀稳定减 10~20s！' },
      { id: 'ethereal_weapon', grade: 'S', reason: '蜂巢附带攻击特效联动疯狂触发！' },
      { id: 'bouncing_bees', grade: 'S', reason: '双倍蜜蜂全屏嗡嗡炸！' },
      { id: 'magic_missile', grade: 'A', reason: '飞弹+蜂巢双重自动索敌。' }
    ],
    antiSynergies: [],
    bestChamps: ['Teemo', 'Morgana', 'Brand', 'Kaisa', 'MissFortune', 'Ezreal', 'Gangplank', 'TwistedFate']
  },
  {
    id: 'soul_siphon_gold',
    name: '灵魂虹吸',
    alias: '暴击吸血',
    en: 'Soul Siphon (Crit)',
    tier: 'gold',
    tags: ['暴击', '回复', 'OP.GG热门'],
    effect: '获得 25% 暴击几率，暴击伤害的 12% 治疗自身（OP.GG 16.24 黄金阶）。',
    synergyNote: '船长、烬、女警、永恩/亚索、男枪、莎弥拉的超级续航暴击卡。',
    itemPivot: { label: '无尽暴击吸血流', items: [6676, 3031, 3036], tip: '暴击越高回血越多，省出一个吸血装格子！' },
    followUps: [
      { id: 'big_shot', grade: 'S', reason: '暴击伤害提高=吸血量同步暴涨！' },
      { id: 'jeweled_gauntlet', grade: 'A', reason: '船长一桶暴击直接满血。' }
    ],
    antiSynergies: [],
    bestChamps: ['Gangplank', 'Jhin', 'Caitlyn', 'Yasuo', 'Graves', 'Samira']
  },
  {
    id: 'upgrade_stormsurge',
    name: '升级：风暴狂涌',
    alias: '风暴狂涌范围核爆',
    en: 'Upgrade: Stormsurge',
    tier: 'gold',
    tags: ['装备特效', 'AP', 'OP.GG热门'],
    effect: '使【风暴狂涌】风啸必定在区域内引爆造成最大生命值魔法伤害，并直接获得 500 金币（OP.GG 16.24）。',
    synergyNote: '死歌、光辉、狐狸、泽拉斯、卡牌、卡莎拿到必补【风暴狂涌】，白嫖500金滚雪球！',
    itemPivot: { label: '风暴狂涌爆发流', items: [4646, 4645, 3089], tip: '第一件或第二件直接冲【风暴狂涌】！' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'S', reason: '风暴引爆配法爆一发融化一片。' },
      { id: 'vulnerable', grade: 'A', reason: '让装备引爆伤害也能暴击。' }
    ],
    antiSynergies: [],
    bestChamps: ['Karthus', 'Lux', 'Ahri', 'Xerath', 'TwistedFate', 'Kaisa', 'Ezreal']
  },
  {
    id: 'upgrade_ie',
    name: '升级：无尽之刃',
    alias: '强化无尽',
    en: 'Upgrade: Infinity Edge',
    tier: 'gold',
    tags: ['暴击', '装备特效', 'OP.GG热门'],
    effect: '大幅强化【无尽之刃】暴击倍率与输出收益（OP.GG 16.24 船长黄金 S 级）。',
    synergyNote: '普朗克、女警、烬、亚索、莎弥拉看到必拿，直接憋无尽毁天灭地。',
    itemPivot: { label: '纯无尽暴击流', items: [3031, 6676, 3036], tip: '尽快合成无尽之刃放大整套暴击装。' },
    followUps: [
      { id: 'soul_siphon_gold', grade: 'S', reason: '暴击伤害翻倍吸血量拉满。' },
      { id: 'big_shot', grade: 'S', reason: '一桶或第四枪秒一切！' }
    ],
    antiSynergies: [],
    bestChamps: ['Gangplank', 'Caitlyn', 'Jhin', 'Yasuo', 'Samira', 'Tristana']
  },
  {
    id: 'transmute_prismatic',
    name: '质变：棱彩阶',
    alias: '白嫖1张彩卡',
    en: 'Transmute: Prismatic',
    tier: 'gold',
    tags: ['黑科技', '整活', 'OP.GG热门'],
    effect: '直接随机获得 1 个棱彩阶强化符文（OP.GG 16.24 黄金前 4 热门）。',
    synergyNote: '用黄金卡位换一张棱彩卡！只要不歪就是血赚一个阶级。',
    itemPivot: { label: '按彩卡定出装', items: [3089, 3031, 3084], tip: '根据随机开出的棱彩卡决定后续路线。' },
    followUps: [],
    antiSynergies: [],
    bestChamps: ['Jhin', 'Karthus', 'Teemo', 'Jayce', 'Brand', 'Gangplank', 'Ashe']
  },
  {
    id: 'marksman_mage',
    name: '神射法师',
    alias: '普攻附带法术爆发',
    en: 'Marksman Mage',
    tier: 'gold',
    tags: ['双修', '普攻特效', 'OP.GG热门'],
    effect: '普攻命中附加基于法术强度的额外魔法伤害，AP 射手与法系 A 人神卡！',
    synergyNote: '卡牌大师、卡莎、凯尔、提莫、大嘴拿了普攻疼得像放技能！',
    itemPivot: { label: 'AP攻速纳什流', items: [3115, 3100, 3089], tip: '法强越高平A越痛，配疾射火炮白嫖秒人。' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '双倍平A双倍法强附伤！' },
      { id: 'wooglet_witchcap', grade: 'S', reason: '高额法强直接拉爆每下平A。' }
    ],
    antiSynergies: [],
    bestChamps: ['TwistedFate', 'Kaisa', 'Kayle', 'Teemo', 'KogMaw']
  },
  {
    id: 'ultimate_recursion',
    name: '终极循环往复',
    alias: '大招+50急速',
    en: 'Ultimate Recursion',
    tier: 'silver',
    tags: ['冷却急速', '大招', 'OP.GG热门'],
    effect: '获得 50 终极技能急速（OP.GG 16.24 白银前 2 神卡）。',
    synergyNote: '死歌、提莫、光辉、寒冰、船长、琴女、星籁歌姬拿了大招转得飞快！',
    itemPivot: { label: '大招急速流', items: [3118, 6696, 3158], tip: 'AP 配残疫，AD 配公理圆弧把大招CD压进极限。' },
    followUps: [
      { id: 'ultimate_revolution', grade: 'S', reason: '双大招+超高大招急速！' },
      { id: 'cant_touch_this', grade: 'S', reason: '大招越快触发无敌帧越频繁。' }
    ],
    antiSynergies: [
      { id: 'back_to_basics', reason: '大招被封印则完全作废！' }
    ],
    bestChamps: ['Karthus', 'Teemo', 'Lux', 'Ashe', 'Gangplank', 'Sona', 'Seraphine', 'Maokai']
  },
  {
    id: 'heavy_hitter',
    name: '重量级打击手',
    alias: '血量转平A伤',
    en: 'Heavy Hitter',
    tier: 'silver',
    tags: ['坦克巨化', '生命值', 'OP.GG热门'],
    effect: '普攻造成相当于你 3.5% 最大生命值的额外物理伤害（OP.GG 16.24 白银神卡）。',
    synergyNote: '塔姆、蒙多、腕豪、茂凯、塞恩、牛头、加里奥拿到平A像砸核弹！',
    itemPivot: { label: '心之钢巨九肉坦', items: [3084, 3748, 3065], tip: '血越多平A越痛，跟巨九完美叠加。' },
    followUps: [
      { id: 'goliath', grade: 'S', reason: '35% 生命值加成直接放大普攻伤害。' },
      { id: 'steel_your_heart', grade: 'S', reason: '疯狂叠钢变身核爆肉山。' }
    ],
    antiSynergies: [],
    bestChamps: ['TahmKench', 'DrMundo', 'Sett', 'Maokai', 'Sion', 'Alistar', 'Galio']
  },
  {
    id: 'master_crafted',
    name: '大师铸就',
    alias: '装备强化伤+45%',
    en: 'Master Crafted',
    tier: 'silver',
    tags: ['装备特效', '爆发', 'OP.GG热门'],
    effect: '装备与强化符文造成的伤害直接提升 45%！（OP.GG 16.24 白银隐藏超模卡）',
    synergyNote: '火男、莫甘娜、提莫、女枪、EZ、卡莎带面具/卢登/飞弹/蜜蜂伤害直接爆炸！',
    itemPivot: { label: '面具卢登特效装', items: [6653, 2503, 6655], tip: '优先买带伤害触发特效的大件，全吃+45%增伤！' },
    followUps: [
      { id: 'magic_missile', grade: 'S', reason: '飞弹本身就是强化符文伤害，直吃+45%！' },
      { id: 'vulnerable', grade: 'S', reason: '装备伤害+45%再暴击！' },
      { id: 'tiny_bees', grade: 'S', reason: '蜜蜂伤害全吃增幅！' }
    ],
    antiSynergies: [],
    bestChamps: ['Brand', 'Morgana', 'Teemo', 'MissFortune', 'Ezreal', 'Kaisa']
  },
  {
    id: 'purist_caster',
    name: '纯粹主义者 - 术师',
    alias: '攻速全转急速',
    en: 'Purist - Caster',
    tier: 'silver',
    tags: ['冷却急速', 'AP', 'OP.GG热门'],
    effect: '获得百分比冷却缩减，并将所有攻击速度转化为技能急速（OP.GG 16.24 白银神卡）。',
    synergyNote: '提莫、杰斯、死歌、茂凯、卡牌、EZ、寒冰、船长都能把没用的攻速全换成CD！',
    itemPivot: { label: '极速法强/技能流', items: [3118, 3115, 4629], tip: '拿了它连纳什之牙都能疯狂转CD。' },
    followUps: [
      { id: 'beat_drop', grade: 'S', reason: '寒冰套路②：鼓声暴起提供 200% 攻速，经术师直接转 130 点技能急速！' },
      { id: 'buzzing_monster', grade: 'S', reason: '寒冰套路③：嗡嗡怪兽 5.0 攻速经术师直转 325 点技能急速，4 秒一个大！' },
      { id: 'archmage', grade: 'S', reason: '寒冰套路①：有术师时 190 急速即可实现 ER 无限互刷大招！' },
      { id: 'infinite_recursion_opgg', grade: 'A', reason: '冲刺 500 满 CD 必备极速卡。' },
      { id: 'ultimate_recursion', grade: 'A', reason: '再补 50 大招急速压缩到极致。' },
      { id: 'shrink_engine', grade: 'A', reason: '参与击杀继续叠技能急速。' }
    ],
    antiSynergies: [
      { id: 'dual_wield', reason: '不要拿来配纯平A攻速流。' }
    ],
    bestChamps: ['Teemo', 'Jayce', 'Karthus', 'Maokai', 'TwistedFate', 'Ezreal', 'Ashe', 'Gangplank', 'Kaisa']
  },
  {
    id: 'giant_power',
    name: '大力',
    alias: '直加20%AD',
    en: 'Might / Heavy AD',
    tier: 'silver',
    tags: ['爆发', 'AD', 'OP.GG热门'],
    effect: '直接获得 20% 攻击力加成（OP.GG 16.24 白银第 1 名！）。',
    synergyNote: '烬、女警、杰斯、EZ、韦鲁斯、船长前期白银位无脑拿，面板直接起飞。',
    itemPivot: { label: '高AD暴击/穿甲流', items: [3031, 6676, 3004], tip: '基础AD堆得越高，20%乘区越夸张！' },
    followUps: [
      { id: 'big_shot', grade: 'S', reason: '高AD乘高暴击伤害一发入魂。' },
      { id: 'one_by_one', grade: 'A', reason: '杰斯/烬/船长面板突破天际。' }
    ],
    antiSynergies: [],
    bestChamps: ['Jhin', 'Caitlyn', 'Jayce', 'Ezreal', 'Varus', 'Gangplank']
  },
  {
    id: 'deft_silver',
    name: '灵巧',
    alias: '直加60%攻速',
    en: 'Deft',
    tier: 'silver',
    tags: ['攻速', 'ADC', 'OP.GG热门'],
    effect: '直接获得 60% 攻击速度（OP.GG 16.24 白银高胜率卡）。',
    synergyNote: '薇恩、寒冰、卡莎、凯尔、剑圣、大嘴前期拿了直接爽A。',
    itemPivot: { label: '特效攻速流', items: [3153, 3124, 6672], tip: '前期不用买攻速鞋就能快速叠出三环！' },
    followUps: [
      { id: 'dual_wield', grade: 'S', reason: '攻速起飞配双发特效撕碎前排。' },
      { id: 'tap_dancer', grade: 'A', reason: '突破攻速上限无限风筝。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '注意：若走一板一眼则会把60%攻速转成AD（对杰斯/盖伦反而是神配合！）。' }
    ],
    bestChamps: ['Vayne', 'Ashe', 'Kaisa', 'Kayle', 'MasterYi', 'KogMaw']
  },
  {
    id: 'escape_plan',
    name: '逃跑计划',
    alias: '残血巨盾缩小',
    en: 'Escape Plan',
    tier: 'silver',
    tags: ['保命', '坦克巨化', 'OP.GG热门'],
    effect: '降至 35% 生命值时获得巨量衰减护盾、移速与体型缩小效果（OP.GG 16.24）。',
    synergyNote: '蒙多、腕豪、茂凯、塞恩残血反打神卡，经常骗对面交完所有技能自己还没死！',
    itemPivot: { label: '半肉反打流', items: [3065, 3084, 3053], tip: '残血护盾+血手/振奋死都死不掉。' },
    followUps: [
      { id: 'protein_shake', grade: 'A', reason: '放大残血触发的护盾厚度。' }
    ],
    antiSynergies: [],
    bestChamps: ['DrMundo', 'Sett', 'Maokai', 'Sion', 'Yasuo', 'XinZhao']
  },
  {
    id: 'ad_to_ap',
    name: '物理转魔法',
    alias: 'AD转AP+15%法强',
    en: 'ADAPt',
    tier: 'silver',
    tags: ['双修', 'AP', 'OP.GG热门'],
    effect: '将额外攻击力转化为法术强度，并额外获得 15% 法术强度（OP.GG 16.24）。',
    synergyNote: '卡牌、艾克、维克托、狐狸、卡莎、EZ 等双修/AP英雄拿到直接赚翻！',
    itemPivot: { label: '高法强混搭流', items: [3146, 3089, 3100], tip: '法强+15%乘区，配大帽数值恐怖。' },
    followUps: [
      { id: 'eureka', grade: 'S', reason: '法强越膨胀急速越高！' },
      { id: 'wooglet_witchcap', grade: 'S', reason: '法强乘区双重叠加。' }
    ],
    antiSynergies: [],
    bestChamps: ['TwistedFate', 'Ekko', 'Viktor', 'Ahri', 'Kaisa', 'Ezreal']
  },
  {
    id: 'zealot_silver',
    name: '狂热者',
    alias: '法强加暴击攻速',
    en: 'Zealot / Fanatic',
    tier: 'silver',
    tags: ['双修', '攻速', 'OP.GG热门'],
    effect: '随法术强度获得额外暴击几率和攻击速度（OP.GG 16.24 卡莎白银 S 级）。',
    synergyNote: '卡莎、天使、老鼠、沙皇、卡牌双修特效神卡！',
    itemPivot: { label: '双修纳什羊刀流', items: [3115, 3124, 6672], tip: 'AP越高A得越快，完美打通双修！' },
    followUps: [
      { id: 'master_of_duality', grade: 'S', reason: '法强暴击攻速滚雪球无限循环。' },
      { id: 'dual_wield', grade: 'A', reason: '双倍触发纳什与被动特效。' }
    ],
    antiSynergies: [],
    bestChamps: ['Kaisa', 'Kayle', 'Twitch', 'TwistedFate']
  },
  {
    id: 'twin_flames',
    name: '双生火焰',
    alias: '白银输出热门',
    en: 'Twin Flames',
    tier: 'silver',
    tags: ['爆发', '丢子', 'OP.GG热门'],
    effect: 'OP.GG 16.24 火男、EZ、女枪、泽拉斯、船长高优先级白银 S/A 级输出强化。',
    synergyNote: '技能输出频率高的英雄白银位优质直伤选择。',
    itemPivot: { label: '高频输出流', items: [3118, 6653, 4645], tip: '顺着主流高伤害装备走即可。' },
    followUps: [
      { id: 'jeweled_gauntlet', grade: 'A', reason: '配合技能暴击体系放大输出。' },
      { id: 'magic_missile', grade: 'A', reason: '持续叠加技能额外段数。' }
    ],
    antiSynergies: [],
    bestChamps: ['Brand', 'Ezreal', 'MissFortune', 'Xerath', 'Gangplank', 'Kaisa', 'TwistedFate']
  },
  // ============== 寒冰五套居家办公体系补全强化 ==============
  {
    id: 'buzzing_monster',
    name: '嗡嗡怪兽',
    alias: 'AD转攻速/5.0攻速神卡',
    en: 'Buzzing Monster',
    tier: 'gold',
    tags: ['攻速', '机制质变', '居家办公', 'OP.GG热门'],
    effect: '将攻击力（AD）转化为攻击速度，且普攻附带额外魔法伤害攻击特效（6神装轻松 5.0 攻速）。',
    synergyNote: '寒冰【术师＋嗡嗡怪兽】居家办公核心！5.0 攻速经【纯粹主义者-术师】可转化高达 325 点技能急速，锻体冲到 500 急速约 4 秒一个大招！',
    itemPivot: { label: '极限攻速转急速流', items: [3177, 6672, 3153, 3115, 3073, 9002], tip: '画面6神装（守护者之刃/海妖/破败/纳什/注力刚壁/猎魔人弩箭）直冲 4.6~5.0 攻速！' },
    followUps: [
      { id: 'purist_caster', grade: 'S', reason: '绝配核爆！5.0 攻速直接转化为 325 点技能急速！' },
      { id: 'beat_drop', grade: 'S', reason: '再叠 200% 攻速转 130 急速，轻松冲破 500 满CD。' },
      { id: 'ultimate_recursion', grade: 'S', reason: '大招+50急速进一步压进4秒一发。' },
      { id: 'recursion_gold', grade: 'A', reason: '直加 60 急速补齐最后缺口。' },
      { id: 'deft_silver', grade: 'A', reason: '直加 60% 攻速加速转急速达标。' },
      { id: 'shrink_engine', grade: 'A', reason: '参与击杀继续叠技能急速。' }
    ],
    antiSynergies: [
      { id: 'one_by_one', reason: '锁死攻速会直接废掉嗡嗡怪兽转化链！' }
    ],
    bestChamps: ['Ashe', 'Vayne', 'Kaisa', 'KogMaw', 'Twitch', 'MasterYi']
  },
  {
    id: 'shrink_engine',
    name: '缩小引擎',
    alias: '击杀变小叠急速',
    en: 'Shrink Engine',
    tier: 'gold',
    tags: ['冷却急速', '移速', 'OP.GG热门', '居家办公'],
    effect: '参与击杀时体型变小并叠加技能急速与移动速度（阵亡损失 65% 层数，OP.GG 16.24 黄金第 8 名）。',
    synergyNote: '居家办公超远丢子寒冰几乎不死，层数能无限叠上去，轻松达成 230/500 急速成型线！',
    itemPivot: { label: '安全远射保层数流', items: [3118, 4005, 4628], tip: '尽量躲在后排拿助攻保住层数，少死等于白送百点急速。' },
    followUps: [
      { id: 'archmage', grade: 'S', reason: '帮寒冰快速迈过 230 急速 ER 互刷阈值。' },
      { id: 'purist_caster', grade: 'S', reason: '冲刺 500 满 CD 必备挂件。' },
      { id: 'infinite_recursion_opgg', grade: 'S', reason: '双重击杀叠急速，越打CD越短。' }
    ],
    antiSynergies: [],
    bestChamps: ['Ashe', 'Teemo', 'Morgana', 'MissFortune', 'Pyke', 'Lillia', 'Ezreal']
  }
];

export const AUGMENT_MAP = Object.fromEntries(AUGMENTS.map(a => [a.id, a]));

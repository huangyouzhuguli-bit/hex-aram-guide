// Archetypal First-Card -> Follow-up Combo Pathways ("先选卡推演总纲")

export const COMBO_ARCHETYPES = [
  {
    id: 'spell_crit_nuke',
    name: '法术暴击核弹流',
    emoji: '💥',
    color: '#d946ef',
    tagline: '一个技能融化半管血，黄字暴击满屏炸',
    triggerIds: ['jeweled_gauntlet', 'vulnerable', 'big_shot'],
    steps: [
      { stage: '首选核心', ids: ['jeweled_gauntlet'], note: '打开技能暴击大门（若开局先刷到易损也能先拿占坑）' },
      { stage: '必抓联动', ids: ['vulnerable', 'magic_missile', 'big_shot'], note: '把持续伤害、装备、飞弹全部纳入暴击乘区' },
      { stage: '终局收尾', ids: ['eureka', 'cant_touch_this', 'sniper_prodigy'], note: '补急速拉频率，或补无敌帧防刺客秒杀' }
    ],
    itemSummary: '残疫 + 影焰 + 大帽（AD技能流转收集者 + 无尽）',
    sampleChamps: ['Ezreal', 'Ashe', 'Brand', 'Lux', 'Vladimir', 'Xerath', 'Maokai'],
    trapWarning: '别混搭【双刀流】等纯平A特效卡，亚索/莎弥拉自带暴击机制别浪费卡位拿珠光护手。'
  },
  {
    id: 'infernal_loop',
    name: '炼狱灼烧永动机',
    emoji: '🔥',
    color: '#f97316',
    tagline: '烫一下减一次CD，全屏火焰根本停不下来',
    triggerIds: ['infernal_conduit', 'vulnerable', 'ice_cold'],
    steps: [
      { stage: '首选核心', ids: ['infernal_conduit'], note: '锁定“灼烧无限叠加 + 减基础技能CD”引擎' },
      { stage: '必抓联动', ids: ['magic_missile', 'vulnerable', 'ice_cold'], note: '飞弹翻倍叠层，易损暴击灼烧，冰杖/冰寒把人定在火里' },
      { stage: '终局收尾', ids: ['eureka', 'mind_to_matter'], note: '压榨最后冷却，缺肉用蓝量转血量站撸' }
    ],
    itemSummary: '兰德里折磨 + 黯炎火炬 + 冰杖 + 残疫',
    sampleChamps: ['Brand', 'Teemo', 'Morgana', 'Rumble', 'Maokai', 'MissFortune', 'Karthus'],
    trapWarning: '不要拿【亮出你的剑】变近战，保持远距离拉扯才能烫死全场。'
  },
  {
    id: 'poke_ult_spam',
    name: '泉水丢子大招连发流',
    emoji: '☄️',
    color: '#38bdf8',
    tagline: '人在塔下站，满屏技能雨和大招自动砸过去',
    triggerIds: ['sniper_prodigy', 'ultimate_revolution', 'magic_missile', 'bread_and_cheese'],
    steps: [
      { stage: '首选核心', ids: ['sniper_prodigy', 'ultimate_revolution'], note: '600码自动射EZ大招，或直接双倍大招' },
      { stage: '必抓联动', ids: ['jeweled_gauntlet', 'magic_missile', 'eureka'], note: '远程技能暴击+飞弹+法强转海量急速' },
      { stage: '终局收尾', ids: ['archmage', 'quest_power', 'bread_and_cheese'], note: '继续压低大招和主力丢子技能CD' }
    ],
    itemSummary: 'AP：残疫 + 卢登/视界专注 + 大帽；AD：魔宗 + 公理圆弧',
    sampleChamps: ['Ezreal', 'Ashe', 'Gangplank', 'Xerath', 'Lux', 'Kaisa', 'Varus', 'Jhin', 'Ziggs'],
    trapWarning: '拿了大招流核心后，绝对禁止拿【回归基本功】封印大招！'
  },
  {
    id: 'onhit_machinegun',
    name: '特效机关枪永动机',
    emoji: '⚡',
    color: '#eab308',
    tagline: '攻速拉满光污染，平A减CD边跑边清屏',
    triggerIds: ['dual_wield', 'mystic_punch', 'bouncing_bees', 'tap_dancer'],
    steps: [
      { stage: '首选核心', ids: ['dual_wield', 'mystic_punch', 'bouncing_bees'], note: '三者任选其一开局就能定下特效机关枪基调' },
      { stage: '必抓联动', ids: ['tap_dancer', 'dual_wield', 'lightning_strikes', 'third_time_harm'], note: '叠满攻速上限，双倍触发破败/三环/闪电/蜜蜂' },
      { stage: '终局收尾', ids: ['ethereal_weapon', 'giant_slayer'], note: '技能也带特效，打大肉毫无压力' }
    ],
    itemSummary: '破败 + 羊刀 + 海妖/飓风 + 智慧末刃',
    sampleChamps: ['Vayne', 'KogMaw', 'Twitch', 'Kaisa', 'Lucian', 'Ashe', 'Trundle'],
    trapWarning: '致命陷阱：绝对不能拿【一板一眼】！锁死攻速直接废掉整套组合！'
  },
  {
    id: 'basic_burst',
    name: '回归基本功 · 小技能怪兽',
    emoji: '💣',
    color: '#f59e0b',
    tagline: '自封大招换取逆天小技能，船长一桶灭队',
    triggerIds: ['back_to_basics', 'one_by_one'],
    steps: [
      { stage: '首选核心', ids: ['back_to_basics'], note: '确认英雄不靠大招吃饭（船长/瑞兹/杰斯/盖伦）' },
      { stage: '必抓联动', ids: ['jeweled_gauntlet', 'bread_and_cheese', 'one_by_one'], note: '小技能暴击+超高专属急速+高AD转换' },
      { stage: '终局收尾', ids: ['big_shot', 'spell_crit_cast', 'ethereal_weapon'], note: '暴击率同时放大伤害与小技能冷却' }
    ],
    itemSummary: 'AD：夺萃之镰/三相 + 无尽 + 收集者；AP：大天使 + 大帽',
    sampleChamps: ['Gangplank', 'Ryze', 'Jayce', 'Garen', 'Ezreal'],
    trapWarning: '大招被封印！严禁拿【你摸不到】【终极刷新】和【残疫/公理圆弧】！'
  },
  {
    id: 'immortal_titan',
    name: '不死巨神兵 Boss 流',
    emoji: '🛡️',
    color: '#22c55e',
    tagline: '血量破万体型堵路，护甲反炸脆皮打不动',
    triggerIds: ['goliath', 'steel_your_heart', 'tank_engine', 'celestial_body', 'armor_blast'],
    steps: [
      { stage: '首选核心', ids: ['steel_your_heart', 'goliath', 'tank_engine'], note: '开局拿到钢化你心或坦克引擎直接起飞' },
      { stage: '必抓联动', ids: ['apex_inventor', 'stackosaurus', 'armor_blast'], note: '心之钢CD减半+层数翻倍+护甲转爆发' },
      { stage: '终局收尾', ids: ['protein_shake', 'celestial_body', 'upgrade_immolate'], note: '回血抗性双拉满变成终极Raid Boss' }
    ],
    itemSummary: '心之钢 + 巨型九头蛇 + 无终恨意 + 振奋/冰心',
    sampleChamps: ['Sion', 'DrMundo', 'TahmKench', 'Maokai', 'Trundle', 'Blitzcrank', 'Garen'],
    trapWarning: '别拿【巨人杀手】！自己变得越大越触发不了体型差增伤。'
  },
  {
    id: 'enchanter_god',
    name: '软辅核爆永动机',
    emoji: '✨',
    color: '#2dd4bf',
    tagline: '一口W抬满全队加双抗，蝴蝶顺便炸死刺客',
    triggerIds: ['windspeaker', 'critical_healing', 'wee_woo', 'dazzling_butterfly'],
    steps: [
      { stage: '首选核心', ids: ['windspeaker', 'wee_woo', 'critical_healing'], note: '任意奶盾核心起手直接变团队挂件神' },
      { stage: '必抓联动', ids: ['dazzling_butterfly', 'critical_healing', 'first_aid_kit'], note: '把治疗护盾放大到暴击级别同时补爆发' },
      { stage: '终局收尾', ids: ['apex_inventor', 'sonic_aria', 'eureka'], note: '月石/救赎CD减半，技能移速全程拉满' }
    ],
    itemSummary: '月石再生器 + 黎明核心 + 救赎 + 流水法杖/香炉',
    sampleChamps: ['Sona', 'Soraka', 'Morgana', 'Lux'],
    trapWarning: '队伍缺输出时可以转半AP配【迷人蝴蝶】，但纯辅助千万别瞎出肉坦装。'
  },
  {
    id: 'untouchable_assassin',
    name: '无敌帧拉扯刺客流',
    emoji: '🗡️',
    color: '#a855f7',
    tagline: '进场无敌切完就跑，对面选不到你气到砸键',
    triggerIds: ['cant_touch_this', 'blade_waltz', 'draw_your_sword'],
    steps: [
      { stage: '首选核心', ids: ['cant_touch_this', 'blade_waltz'], note: '用无敌帧与不可选取解决刺客/近战进场暴毙痛点' },
      { stage: '必抓联动', ids: ['draw_your_sword', 'ultimate_revolution', 'spin_to_win'], note: '男枪/厄加特/莎弥拉变近战或双大招无限耍赖' },
      { stage: '终局收尾', ids: ['big_shot', 'soul_eater', 'eureka'], note: '收割回血+压缩大招CD追上无敌内置冷却' }
    ],
    itemSummary: '收集者 + 公理圆弧 + 无尽/饮血剑',
    sampleChamps: ['Samira', 'Pyke', 'Zed', 'Graves', 'Urgot', 'Vladimir', 'Katarina'],
    trapWarning: '拿了【你摸不到】后绝对不能拿【回归基本功】封印大招！'
  }
];

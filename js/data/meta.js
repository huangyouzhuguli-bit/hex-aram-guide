// Item dictionary & patch meta info for 海克斯大乱斗 (ARAM: Mayhem)

export const PATCH_META = {
  versionLabel: 'OP.GG 16.24 实测同步 · 海克斯大乱斗',
  updatedAt: '2026-12-31',
  sourceUrl: 'https://op.gg/zh-cn/lol/modes/aram-mayhem',
  totalOpggChamps: 173,
  draftRounds: [
    { round: 1, level: '3级（开局）', role: '定流派 · 拿核心引擎', desc: '决定整局走 AP/AD/坦/辅助 哪条路线，选好后系统立即帮你锁定后续搭配！' },
    { round: 2, level: '7级（中期）', role: '找联动 · 凑化学反应', desc: '围绕第1张卡找能触发乘区联动或减CD循环的搭档卡。' },
    { round: 3, level: '11级（核心）', role: '补乘区 · 质变爆发期', desc: '拉高暴击/特效/急速/坦度上限，或补一张无敌/护盾保命卡防暴毙。' },
    { round: 4, level: '15级（终局）', role: '拼上限 · 收尾成型', desc: '补齐最后短板：输出够了选保命/移速，缺伤害选斩杀/法穿/暴击放大。' }
  ],
  patchNotes: [
    {
      title: '已同步 OP.GG 16.24 真实海克斯大乱斗数据',
      text: '已从 op.gg/zh-cn/lol/modes/aram-mayhem 拉取 173 位英雄梯队排名（含前 21 名完整 T1 阵容）、卡牌/EZ/寒冰/船长/卡莎/茂凯等实测核心出装与棱彩/黄金/白银强化排序。注：OP.GG 实时页面展示排名(#)与梯队(T1~T5)及强化 S/A 评级，不公开具体胜率百分比。'
    },
    {
      title: '为什么 EZ(#170/T4)、卡莎(#172/T4)、寒冰(#173/T5) 必须看配卡？',
      text: '这几位都是大乱斗超级人气“丢子/爽玩”英雄，路人盲出帝国指令或乱拿冲突卡很容易坐牢。本站同时给出她们的【OP.GG 主流高胜率装】与【爽玩 AP/丢子装】，并标清每张首卡后续怎么搭配！'
    },
    {
      title: '26.12+ 独立强化符文 & 选卡黄金法则',
      text: '26.12 起官方移除了强制凑套装羁绊，将热门效果转为独立强化符文。记住：别贪颜色，看联动！（例如【虚幻武器】在 16.24 为黄金阶，【回归基本功】封印大招绝对别配【终极刷新/你摸不到】）。'
    }
  ],
  externalSources: [
    { name: 'OP.GG (ARAM: Mayhem)', url: 'https://www.op.gg', tag: '实时英雄梯队' },
    { name: 'Blitz.gg', url: 'https://blitz.gg', tag: '局内悬浮窗' },
    { name: 'Hexdata 海克斯数据站', url: 'https://hexdata.com.cn', tag: '国服数据榜' },
    { name: 'ARAM Mayhem 图鉴', url: 'https://arammayhem.com', tag: '海外强化图鉴' },
    { name: '海斗王数据库', url: 'https://haidouwang.top', tag: '中文胜率排行' }
  ]
};

export const ITEMS = {
  // AP 核心
  3118: { name: '残疫', short: '大招急速+灼烧', cat: 'AP' },
  6655: { name: '卢登的伙伴', short: '远程爆发溅射', cat: 'AP' },
  4645: { name: '影焰', short: '残血法术暴击', cat: 'AP' },
  3089: { name: '灭世者的死亡之帽', short: '极限法强', cat: 'AP' },
  3135: { name: '虚空之杖', short: '百分比法穿', cat: 'AP' },
  4646: { name: '风暴狂涌', short: '爆发电击+移速', cat: 'AP' },
  6653: { name: '兰德里的折磨', short: '百分比灼烧', cat: 'AP' },
  2503: { name: '黯炎火炬', short: '持续燃烧+法强', cat: 'AP' },
  3116: { name: '瑞莱的冰晶节杖', short: '技能群体减速', cat: 'AP' },
  3157: { name: '中娅沙漏', short: '金身保命', cat: 'AP' },
  3100: { name: '巫妖之祸', short: '技能接平A爆发', cat: 'AP' },
  3115: { name: '纳什之牙', short: '攻速法强特效', cat: 'AP' },
  4633: { name: '峡谷制造者', short: '持续作战吸血', cat: 'AP' },
  3003: { name: '大天使之杖', short: '法力转法强+盾', cat: 'AP' },
  6657: { name: '时光之杖', short: '成长血蓝法强', cat: 'AP' },
  4628: { name: '视界专注', short: '远距离增伤', cat: 'AP' },
  3165: { name: '莫雷洛秘典', short: '法系重伤', cat: 'AP' },
  3152: { name: '海克斯火箭腰带', short: '突进拉扯', cat: 'AP' },
  4629: { name: '星界驱驰', short: '高急速+移速', cat: 'AP' },
  4005: { name: '帝国指令', short: '控场标记增伤', cat: 'SUP' },
  // AD / 穿甲 / 暴击
  3004: { name: '魔宗', short: '蓝量转AD特效', cat: 'AD' },
  6696: { name: '公理圆弧', short: '击杀返还大招CD', cat: 'AD' },
  6676: { name: '收集者', short: '穿甲+暴击斩杀', cat: 'AD' },
  3031: { name: '无尽之刃', short: '暴击伤害质变', cat: 'AD' },
  6673: { name: '不朽盾弓', short: '暴击保命护盾', cat: 'AD' },
  3072: { name: '饮血剑', short: '高额吸血', cat: 'AD' },
  3036: { name: '多米尼克领主的致意', short: '打坦百分比穿甲', cat: 'AD' },
  3033: { name: '凡性的提醒', short: 'AD重伤破甲', cat: 'AD' },
  6694: { name: '赛瑞尔达的怨恨', short: '穿甲+技能减速', cat: 'AD' },
  3142: { name: '幽梦之灵', short: '穿甲+加速', cat: 'AD' },
  6697: { name: '狂妄', short: '击杀无限叠AD', cat: 'AD' },
  6701: { name: '机会', short: '高额穿甲爆发', cat: 'AD' },
  3814: { name: '夜之锋刃', short: '法术护盾', cat: 'AD' },
  3508: { name: '夺萃之镰', short: '咒刃+回蓝暴击', cat: 'AD' },
  3078: { name: '三相之力', short: '综合咒刃战士装', cat: 'AD' },
  3161: { name: '朔极之矛', short: '技能急速+增伤', cat: 'AD' },
  3071: { name: '黑色切割者', short: '叠层破甲', cat: 'AD' },
  3074: { name: '贪欲九头蛇', short: '吸血+AOE溅射', cat: 'AD' },
  6698: { name: '亵渎九头蛇', short: '穿甲斩杀溅射', cat: 'AD' },
  6631: { name: '挺进破坏者', short: '黏人减速', cat: 'AD' },
  6672: { name: '海妖杀手', short: '三环持续伤害', cat: 'AD' },
  3153: { name: '破败王者之刃', short: '百分比切坦', cat: 'AD' },
  3124: { name: '鬼索的狂暴之刃', short: '特效双倍触发', cat: 'AD' },
  6675: { name: '纳沃利迅刃', short: '普攻刷小技能', cat: 'AD' },
  3085: { name: '卢安娜的飓风', short: '分裂多重箭', cat: 'AD' },
  3087: { name: '斯塔缇克电刃', short: '连锁闪电清线', cat: 'AD' },
  3302: { name: '界弓', short: '双抗+双穿特效', cat: 'AD' },
  3091: { name: '智慧末刃', short: '魔抗攻速特效', cat: 'AD' },
  6333: { name: '死亡之舞', short: '延缓爆发续航', cat: 'AD' },
  3156: { name: '玛莫提乌斯之噬', short: '法术护盾', cat: 'AD' },
  3053: { name: '斯特拉克的挑战护手', short: '血量巨盾', cat: 'AD' },
  // 坦克 / 战士肉装
  3084: { name: '心之钢', short: '无限叠最大生命', cat: 'TANK' },
  3748: { name: '巨型九头蛇', short: '血量转平A伤害', cat: 'TANK' },
  3068: { name: '日炎圣盾', short: '贴脸灼烧', cat: 'TANK' },
  2502: { name: '无终恨意', short: '团战周期吸血', cat: 'TANK' },
  3075: { name: '荆棘之甲', short: '反伤重伤', cat: 'TANK' },
  3083: { name: '狂徒铠甲', short: '脱战满血续航', cat: 'TANK' },
  3065: { name: '振奋盔甲', short: '治疗护盾增幅', cat: 'TANK' },
  3110: { name: '冰霜之心', short: '蓝量护甲减攻速', cat: 'TANK' },
  4401: { name: '自然之力', short: '叠加高魔抗移速', cat: 'TANK' },
  3119: { name: '末日寒冬', short: '蓝量转血+控盾', cat: 'TANK' },
  3143: { name: '兰顿之兆', short: '克制暴击', cat: 'TANK' },
  2504: { name: '败魔', short: '超厚魔法护盾', cat: 'TANK' },
  3742: { name: '亡者的板甲', short: '移速+爆发减速', cat: 'TANK' },
  // 辅助
  6617: { name: '月石再生器', short: '治疗护盾连锁', cat: 'SUP' },
  3504: { name: '炽热香炉', short: '加攻速附伤', cat: 'SUP' },
  6616: { name: '流水法杖', short: '加法强急速', cat: 'SUP' },
  3107: { name: '救赎', short: '范围回血真伤', cat: 'SUP' },
  6621: { name: '黎明核心', short: '回蓝转奶盾量', cat: 'SUP' },
  // OP.GG 16.24 补充装备
  3094: { name: '疾射火炮', short: '超远攻击距离', cat: 'AD' },
  3046: { name: '幻影之舞', short: '高攻速移速暴击', cat: 'AD' },
  3095: { name: '岚切', short: '充能爆发移速', cat: 'AD' },
  3032: { name: '育恩塔尔荒野箭', short: '攻速暴击叠层', cat: 'AD' },
  3146: { name: '海克斯科技枪刃', short: '双修爆发吸血', cat: 'AP' },
  6665: { name: '千变者贾修', short: '战斗叠双抗', cat: 'TANK' },
  6664: { name: '璀璨回响', short: '魔抗献祭清线', cat: 'TANK' },
  3190: { name: '钢铁烈阳之匣', short: '群体护盾', cat: 'SUP' },
  3139: { name: '水银弯刀', short: '解控吸血', cat: 'AD' },
  // 寒冰五套居家办公体系新增装备
  3137: { name: '蜕生', short: '法穿+技能急速+团奶', cat: 'AP' },
  3073: { name: '海克斯注力刚壁', short: '大招急速+开大攻速', cat: 'AD' },
  3177: { name: '守护者之刃', short: '高急速出门神器', cat: 'START' },
  9001: { name: '无穷饥渴', short: '额外AD转技能急速+吸血', cat: 'AD' },
  9002: { name: '猎魔人弩箭', short: '大招急速+开大3下必暴', cat: 'AD' },
  // 鞋 / 散件
  3020: { name: '法师之靴', short: '固定法穿', cat: 'BOOT' },
  3158: { name: '明朗之靴', short: '技能急速(CD)', cat: 'BOOT' },
  3006: { name: '狂战士胫甲', short: '攻速', cat: 'BOOT' },
  3047: { name: '铁板靴', short: '护甲格挡', cat: 'BOOT' },
  3111: { name: '水银之靴', short: '韧性魔抗', cat: 'BOOT' },
  3009: { name: '轻灵之靴', short: '移速减减速', cat: 'BOOT' },
  3112: { name: '守护者法球', short: '前期法强回蓝', cat: 'START' },
  3184: { name: '守护者战锤', short: '前期AD吸血', cat: 'START' },
  2051: { name: '守护者号角', short: '前期肉盾回血', cat: 'START' },
  3070: { name: '女神之泪', short: '叠蓝量转核心装', cat: 'START' }
};

export const ROLE_FILTERS = [
  { id: 'all', label: '全部英雄', icon: '✦' },
  { id: 'poke', label: '丢子 · AP黑科技', icon: '☄' },
  { id: 'adc', label: '射手 · 特效暴击', icon: '◎' },
  { id: 'mage', label: '法师 · 灼烧爆发', icon: '❖' },
  { id: 'fighter', label: '战士 · 刺客秒人', icon: '⚔' },
  { id: 'tank', label: '坦克 · 不死Boss', icon: '⛨' },
  { id: 'support', label: '软辅 · 奶盾核爆', icon: '✚' }
];

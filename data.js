/**
 * CultureRadar Mock 数据
 * 替换为真实接口时保持字段名一致即可。
 */
window.CR_DATA = {
  topToday: [
    { rank: 1, title: '三星堆 · 古蜀文明特展', tag: '考古/历史', delta: '+38%', up: true },
    { rank: 2, title: '哈尔滨冰雪大世界 2026', tag: '主题乐园', delta: '+27%', up: true },
    { rank: 3, title: '泉州非遗 · 蟳埔簪花', tag: '非遗', delta: '+22%', up: true },
    { rank: 4, title: '甘肃天水麻辣烫', tag: '城市出圈', delta: '+19%', up: true },
    { rank: 5, title: '故宫 · 紫禁奇珍', tag: '博物馆', delta: '+12%', up: true },
    { rank: 6, title: '敦煌飞天舞', tag: '宗教/艺术', delta: '+9%', up: true },
    { rank: 7, title: '潮汕英歌舞', tag: '非遗', delta: '+7%', up: true },
    { rank: 8, title: '黑神话 · 山西古建联动', tag: '游戏文旅', delta: '-4%', up: false }
  ],

  trend: [
    { name: '蟳埔簪花', cat: '非遗', heat: 92, delta: '+44%' },
    { name: '三星堆青铜面具', cat: '考古', heat: 89, delta: '+38%' },
    { name: '冰雪大世界', cat: '主题乐园', heat: 86, delta: '+27%' },
    { name: '苗族银饰', cat: '非遗', heat: 78, delta: '+24%' },
    { name: '敦煌飞天', cat: '宗教/艺术', heat: 75, delta: '+18%' },
    { name: '苏州园林月夜', cat: '5A 景区', heat: 71, delta: '+16%' },
    { name: '景德镇陶瓷', cat: '非遗', heat: 68, delta: '+14%' },
    { name: '武当山道乐', cat: '宗教/音乐', heat: 64, delta: '+11%' }
  ],

  // 四象限（已归档，保留数据以便恢复）
  quadrant: [
    { x: 88, y: 82, type: 'ip', name: '三星堆青铜文明' },
    { x: 78, y: 70, type: 'ip', name: '冰雪大世界' },
    { x: 64, y: 86, type: 'travel', name: '故宫博物院' },
    { x: 72, y: 60, type: 'ip', name: '蟳埔簪花' },
    { x: 56, y: 78, type: 'travel', name: '敦煌莫高窟' },
    { x: 84, y: 48, type: 'platform', name: '#国风变装挑战' },
    { x: 92, y: 38, type: 'platform', name: '#天水麻辣烫' },
    { x: 44, y: 88, type: 'gov', name: '杭州亚运文化推广' },
    { x: 38, y: 64, type: 'gov', name: '成都大运会延伸' },
    { x: 30, y: 30, type: 'travel', name: '西安城墙夜游' },
    { x: 60, y: 72, type: 'ip', name: '苗族银饰' },
    { x: 76, y: 54, type: 'platform', name: '#敦煌飞天舞' },
    { x: 22, y: 50, type: 'ip', name: '武当道乐' }
  ],

  ipCards: [
    { name: '三星堆 · 古蜀文明', cat: '考古/历史', region: '四川 · 广汉',
      heat: 96, rating: 4.9, cost: '中', audience: 'Z世代 · 国风爱好者',
      cover: './assets/images/ip-sanxingdui.png',
      suggest: '可联动「青铜神树」皮肤、考古解谜玩法，借势新一轮特展爆点。' },
    { name: '哈尔滨冰雪大世界', cat: '主题乐园', region: '黑龙江 · 哈尔滨',
      heat: 91, rating: 4.8, cost: '高', audience: '亲子 · 年轻情侣',
      cover: './assets/images/ip-harbin-ice.png',
      suggest: '冬季档线下主题区 + 限定冰雪皮肤，复用「南方小土豆」热梗破圈。' },
    { name: '蟳埔簪花', cat: '非遗', region: '福建 · 泉州',
      heat: 88, rating: 4.9, cost: '低', audience: '女性玩家 · 国风爱好者',
      cover: './assets/images/ip-zanhua.png',
      suggest: '推出簪花头饰外观 + KOL 探店日，文旅 ROI 极高。' },
    { name: '敦煌飞天', cat: '宗教/艺术', region: '甘肃 · 敦煌',
      heat: 84, rating: 4.9, cost: '中', audience: '硬核国风 · 二次元',
      cover: './assets/images/ip-dunhuang.png',
      suggest: '配合敦煌研究院数字藏品，推出飞天技能特效，长尾价值高。' },
    { name: '苗族银饰', cat: '非遗', region: '贵州 · 黔东南',
      heat: 79, rating: 4.7, cost: '低', audience: '女性 · 文化收藏',
      cover: './assets/images/ip-miao-silver.png',
      suggest: '银饰外观 + 苗年节联动，可对接黔东南州文旅局共建。' },
    { name: '黑神话 · 山西古建', cat: '游戏文旅', region: '山西 · 全省',
      heat: 76, rating: 4.9, cost: '高', audience: '硬核玩家 · 旅游博主',
      cover: './assets/images/ip-shanxi-temple.png',
      suggest: '联动玲珑塔、悬空寺等古建打卡，构建游戏 IP × 文旅深度路线。' },
    { name: '景德镇陶瓷', cat: '非遗', region: '江西 · 景德镇',
      heat: 72, rating: 4.7, cost: '低', audience: '生活方式 · 收藏',
      cover: './assets/images/ip-jingdezhen.png',
      suggest: '推出瓷器主题家具/头像框，联动陶溪川市集做线下快闪。' },
    { name: '苏州园林夜游', cat: '5A 景区', region: '江苏 · 苏州',
      heat: 70, rating: 4.8, cost: '中', audience: '家庭 · 文化向',
      cover: './assets/images/ip-suzhou-garden.png',
      suggest: '在游戏中复刻拙政园场景，反向引流线下「夜游园林」沉浸演出。' }
  ],

  travel: [
    // SSV 合作推荐（排在最前）
    { name: '景德镇 · 千年瓷都', loc: '江西 景德镇', tag: '准世界文化遗产', pills: ['遗产共建', '皮肤共创', '工坊体验'],
      cover: './assets/images/ssv-jingdezhen.png',
      window: '常年开放', fit: '92%', ssv: true,
      detailUrl: './detail/jingdezhen.html' },
    { name: '白鹤梁 · 水下题刻博物馆', loc: '重庆 涪陵', tag: '准世界文化遗产', pills: ['世界首座水下博物馆', '数字孪生', '研学'],
      cover: './assets/images/ssv-baiheliang.png',
      window: '已开放', fit: '88%', ssv: true },
    { name: '三星堆 · 古蜀文明遗址', loc: '四川 广汉', tag: '准世界文化遗产', pills: ['IP 授权', '考古联名', '特展'],
      cover: './assets/images/ssv-sanxingdui.png',
      window: 'Q2 - Q4', fit: '95%', ssv: true },
    { name: '云居寺 · 石经山', loc: '北京 房山', tag: '准世界记忆名录', pills: ['石经数字化', '佛教文化', '文创'],
      cover: './assets/images/ssv-yunju.png',
      window: '常年开放', fit: '85%', ssv: true },
    { name: '广东醒狮', loc: '广东 全省', tag: '准世界级非遗', pills: ['IP 联名', '动作设计', '春节大事件'],
      cover: './assets/images/ssv-lion.png',
      window: '春节档/全年活动', fit: '90%', ssv: true },

    // 常规文旅项目
    { name: '故宫博物院 · 数字文物库', loc: '北京', tag: '博物馆 · 一级', pills: ['IP 授权', '数字藏品', '内容共创'],
      cover: './assets/images/tr-forbidden-city.png',
      window: '常年开放', fit: '95%' },
    { name: '敦煌研究院 · 数字敦煌', loc: '甘肃 敦煌', tag: '5A · 世界遗产', pills: ['IP 联名', '皮肤共创', '展览嵌入'],
      cover: './assets/images/tr-dunhuang-cave.png',
      window: 'Q3 - Q4', fit: '92%' },
    { name: '陕西历史博物馆', loc: '陕西 西安', tag: '博物馆 · 一级', pills: ['文物IP', '研学路线'],
      cover: './assets/images/tr-shaanxi-museum.png',
      window: 'Q2 起', fit: '88%' },
    { name: '冰雪大世界 · 主题园区', loc: '黑龙江 哈尔滨', tag: '主题乐园', pills: ['场地植入', '冬季营销', '门票联动'],
      cover: './assets/images/tr-harbin-park.png',
      window: 'Q4 - 次年Q1', fit: '90%' }
  ],

  gov: [
    // 重磅活动：可点开详情页
    { id: 'song-yun', flag: '美', org: '高校',
      title: '中国美术学院 · 宋韵美学系列展（郑州站征集中）',
      cover: './assets/images/edu-songyun.png',
      desc: '中国美院联合地方文旅举办「宋韵今辉」城市巡展，已落地杭州、开封、赣州，党媒央媒持续报道。当前正在征集郑州站作品，游戏可投递 PV、原画、概念设计等数字艺术作品入选巡展并收录《宋韵艺术美学展览作品集》。',
      budget: '巡展 + 出版 + 国际论坛资源', time: '首轮截止 2026 / 7 / 5',
      contact: '视觉中国协同创新中心', status: 'open', statusText: '正在征集',
      detailUrl: './detail/song-yun.html',
      featured: true },

    { flag: '川', org: '政府', title: '四川 · 三星堆古蜀文化月',
      cover: './assets/images/gov-sichuan.png',
      desc: '广汉市政府牵头，结合特展进行全国巡回推广。提供 30% 配套资金 + 媒体置换，欢迎游戏方共建数字内容与全民互动玩法。',
      budget: '2000 万', time: '2026 Q3 - Q4', contact: '宣传部文产处', status: 'open', statusText: '正在征集' },
    { flag: '陇', org: '政府', title: '甘肃 · 「数字敦煌」全球计划',
      cover: './assets/images/gov-gansu.png',
      desc: '与敦煌研究院共建数字内容矩阵，开放飞天、壁画等数字资产，给予游戏方专项授权减免与海外推广绿色通道。',
      budget: '1500 万', time: '2026 全年', contact: '省文旅厅', status: 'open', statusText: '正在征集' },
    { flag: '黑', org: '政府', title: '哈尔滨 · 冰雪文旅 2026 大事件',
      cover: './assets/images/gov-harbin.png',
      desc: '复制「南方小土豆」破圈成功经验，市政府希望联动头部游戏共同打造「冰雪宇宙」品牌活动，配套土地、税收倾斜政策。',
      budget: '3000 万', time: '2026 Q4', contact: '市文旅局', status: 'soon', statusText: '7 月开放' },
    { flag: '闽', org: '政府', title: '泉州 · 海丝非遗复兴计划',
      cover: './assets/images/gov-quanzhou.png',
      desc: '蟳埔簪花、提线木偶、南音等非遗 IP 包，区政府提供拍摄基地、KOL 资源与媒体置换，并对优质共创项目按支出 50% 返补。',
      budget: '800 万', time: '2026 Q2 - Q3', contact: '丰泽区文旅局', status: 'open', statusText: '正在征集' },
    { flag: '黔', org: '政府', title: '黔东南 · 苗年节文化年',
      cover: './assets/images/gov-qiandongnan.png',
      desc: '苗族银饰、苗寨建筑、芦笙文化打包推广。州政府提供税收减免、拍摄通道与跨州联动资源。',
      budget: '600 万', time: '2026 Q4 起', contact: '州委宣传部', status: 'soon', statusText: '8 月开放' },
    { flag: '苏', org: '政府', title: '苏州 · 江南文化数字化工程',
      cover: './assets/images/gov-suzhou.png',
      desc: '园林、昆曲、苏绣三大主题，市政府寻找游戏方共建「数字江南」沉浸体验，对接姑苏区专项产业基金。',
      budget: '1200 万', time: '2026 Q3', contact: '市文广旅局', status: 'open', statusText: '正在征集' },

    // 高校合作机会（带研究/资源倾斜激励）
    { flag: '清', org: '高校', title: '清华大学 · 文化遗产数字化实验室',
      cover: './assets/images/edu-tsinghua.png',
      desc: '可联合申报国家文化数字化战略课题，提供考据顾问、青年教师团队与博士生人力，研究经费按 1:1 配套，论文/专利联署。',
      budget: '研究经费配套 300 万', time: '2026 全年滚动', contact: '美术学院文创中心', status: 'open', statusText: '滚动开放' }
  ],

  platforms: {
    douyin: {
      label: '抖音',
      realtime: [
        { title: '#三星堆青铜神树', sub: '考古博主刚开播，1 小时破百万播放', tags: ['爆发', '可联动'], views: '186 万', delta: '+412%' },
        { title: '#天水麻辣烫第二轮', sub: '本地 KOL 二次发酵', tags: ['上升'], views: '92 万', delta: '+178%' },
        { title: '#蟳埔簪花拍照', sub: '泉州五一旅拍刷屏', tags: ['上升', '强地域'], views: '78 万', delta: '+136%' },
        { title: '#冰雪大世界预热', sub: '官方账号官宣 12 月开园', tags: ['季节性'], views: '54 万', delta: '+98%' },
        { title: '#国风变装', sub: '汉服 KOL 直播带火', tags: ['长青'], views: '230 万', delta: '+44%' }
      ],
      d7: [
        { title: '#三星堆青铜神树', sub: '考古博主带火，全民复刻面具', tags: ['上升期', '可联动'], views: '12.4 亿', delta: '+58%' },
        { title: '#蟳埔簪花探店', sub: '泉州本地达人发起，旅拍刷屏', tags: ['上升期', '强地域'], views: '8.7 亿', delta: '+44%' },
        { title: '#国风变装挑战', sub: '汉服 KOL 持续输出，长尾稳定', tags: ['长青', '高UGC'], views: '36.2 亿', delta: '+12%' },
        { title: '#冰雪大世界2026', sub: '冬季前哨：冰雕预热视频破圈', tags: ['季节性', '可联动'], views: '5.1 亿', delta: '+27%' },
        { title: '#天水麻辣烫', sub: '城市出圈典型案例', tags: ['爆发期'], views: '24.6 亿', delta: '+19%' }
      ],
      d30: [
        { title: '#国风变装挑战', sub: '月度持续霸榜，长青赛道', tags: ['长青', '高UGC'], views: '124.8 亿', delta: '+8%' },
        { title: '#三星堆古蜀新发现', sub: '考古纪录片 + 直播双驱动', tags: ['上升期'], views: '48.6 亿', delta: '+62%' },
        { title: '#蟳埔簪花', sub: '稳定爆发，文创联名持续', tags: ['上升期', '高转化'], views: '32.5 亿', delta: '+38%' },
        { title: '#敦煌飞天舞', sub: '舞蹈区 KOL 集中输出', tags: ['上升期'], views: '21.3 亿', delta: '+24%' },
        { title: '#天水麻辣烫', sub: '热度从巅峰回落但仍高位', tags: ['回落期'], views: '88.2 亿', delta: '-12%' }
      ]
    },
    kuaishou: {
      label: '快手',
      realtime: [
        { title: '#苗族银匠直播', sub: '黔东南匠人现场打银', tags: ['爆发', '低成本'], views: '46 万', delta: '+286%' },
        { title: '#东北早市探店', sub: '凌晨档热门生活流', tags: ['上升'], views: '38 万', delta: '+142%' },
        { title: '#县城周末游', sub: '小城达人持续产出', tags: ['上升'], views: '27 万', delta: '+88%' }
      ],
      d7: [
        { title: '#苗族银饰二创', sub: '黔东南达人原生内容池', tags: ['新兴', '低成本'], views: '3.4 亿', delta: '+62%' },
        { title: '#东北早市文化', sub: '生活流爆款赛道', tags: ['上升期'], views: '6.8 亿', delta: '+38%' },
        { title: '#非遗手艺人', sub: '景德镇 / 苏绣 / 银匠合集', tags: ['长青', '可深度合作'], views: '11.2 亿', delta: '+15%' },
        { title: '#县城旅游攻略', sub: '小城出圈风潮持续', tags: ['上升期'], views: '4.9 亿', delta: '+28%' }
      ],
      d30: [
        { title: '#非遗手艺人', sub: '长青头部赛道', tags: ['长青'], views: '38.6 亿', delta: '+12%' },
        { title: '#苗族银饰', sub: '黔东南文化整体出圈', tags: ['上升期'], views: '14.2 亿', delta: '+46%' },
        { title: '#东北烟火气', sub: '生活类持续输出', tags: ['长青'], views: '24.8 亿', delta: '+22%' },
        { title: '#县城旅游', sub: '逆向旅游趋势赛道', tags: ['上升期'], views: '18.7 亿', delta: '+34%' }
      ]
    },
    bilibili: {
      label: 'B站',
      realtime: [
        { title: '#黑神话取景实拍', sub: '头部 UP 主新片首日 30 万播放', tags: ['爆发', '高契合'], views: '32 万', delta: '+318%' },
        { title: '#敦煌乐舞还原', sub: '舞蹈区新作上线', tags: ['上升'], views: '18 万', delta: '+126%' },
        { title: '#古建测绘 vlog', sub: '考据党 UP 主联动', tags: ['硬核'], views: '11 万', delta: '+72%' }
      ],
      d7: [
        { title: '#国创动画考据', sub: '考据党解析中传承文化', tags: ['硬核', '高契合'], views: '2.6 亿', delta: '+34%' },
        { title: '#黑神话取景地', sub: 'UP 主古建巡游纪录片', tags: ['高契合', '可联动'], views: '4.2 亿', delta: '+45%' },
        { title: '#敦煌乐舞还原', sub: '舞蹈区头部 UP 持续发布', tags: ['上升期'], views: '1.8 亿', delta: '+28%' },
        { title: '#纪录片中国', sub: '美食 / 文物 / 非遗系列', tags: ['长青', '高调性'], views: '8.5 亿', delta: '+9%' }
      ],
      d30: [
        { title: '#纪录片中国', sub: '月度稳定长青赛道', tags: ['长青', '高调性'], views: '32.4 亿', delta: '+6%' },
        { title: '#黑神话取景地', sub: '游戏带动文旅，月度持续发酵', tags: ['高契合'], views: '14.8 亿', delta: '+58%' },
        { title: '#国创动画考据', sub: '硬核内容持续输出', tags: ['硬核'], views: '9.6 亿', delta: '+28%' },
        { title: '#敦煌系列', sub: '舞蹈/绘画/历史多区联动', tags: ['上升期'], views: '6.2 亿', delta: '+22%' }
      ]
    },
    xhs: {
      label: '小红书',
      realtime: [
        { title: '#簪花妆容教程', sub: '美妆博主连续两条爆款', tags: ['爆发', '高转化'], views: '58 万', delta: '+334%' },
        { title: '#博物馆穿搭', sub: '故宫春季穿搭刚刚发布', tags: ['上升'], views: '32 万', delta: '+148%' },
        { title: '#新中式婚礼现场', sub: '婚礼博主分享潮新作', tags: ['上升'], views: '21 万', delta: '+96%' }
      ],
      d7: [
        { title: '#簪花穿搭', sub: '女性向爆款赛道，转化高', tags: ['爆发期', '高转化'], views: '4.1 亿', delta: '+72%' },
        { title: '#博物馆穿搭', sub: '故宫/陕历博联动产出', tags: ['上升期', '高契合'], views: '2.3 亿', delta: '+51%' },
        { title: '#新中式婚礼', sub: '高端美学赛道', tags: ['长青'], views: '3.8 亿', delta: '+22%' },
        { title: '#非遗手作体验', sub: '城市周末新去处', tags: ['上升期'], views: '1.6 亿', delta: '+33%' }
      ],
      d30: [
        { title: '#新中式婚礼', sub: '高端美学持续霸榜', tags: ['长青'], views: '18.4 亿', delta: '+18%' },
        { title: '#簪花穿搭', sub: '女性向爆款持续转化', tags: ['上升期', '高转化'], views: '14.6 亿', delta: '+44%' },
        { title: '#博物馆穿搭', sub: '与文旅联动的精品赛道', tags: ['上升期'], views: '8.2 亿', delta: '+32%' },
        { title: '#非遗手作体验', sub: '城市周末新去处月度稳定', tags: ['上升期'], views: '5.4 亿', delta: '+26%' }
      ]
    }
  },

  emerging: [
    { title: '泉州 · 妆糕人捏面', sub: '小众非遗，3 位达人正在发酵', pred: '预计 30 天后进入爆发期' },
    { title: '云南 · 哈尼梯田夜景', sub: '摄影圈先行，文旅尚未跟进', pred: '可作为 Q3 联动备选' },
    { title: '潮汕 · 英歌舞', sub: '春节出圈后持续高位，二次发酵', pred: '建议立刻沟通' },
    { title: '贵州 · 村BA / 村超', sub: '体育 + 民族文化双重 buff', pred: '强政府背书，建议跟进' }
  ],

  scoringTargets: [
    { id: 'sxd', name: '三星堆 · 古蜀文明特展',
      score: 92, verdict: '高热度 + 高契合 + 政府背书强，是本季度优先级最高的联动机会，建议立刻进入立项流程。',
      verdictType: 'go',
      dims: [
        { lbl: '当前热度', v: 96 }, { lbl: '调性契合', v: 90 },
        { lbl: '合作成本', v: 78 }, { lbl: '玩家声量', v: 92 }, { lbl: '政府支持', v: 95 }
      ],
      opp: ['新馆刚开放，自然流量充沛', '广汉政府主动征集联动，绿色通道'],
      risk: ['需符合考古文物授权规范', '同期已有 2 家厂商在洽谈，需快进'],
      plays: [
        { t: '皮肤共创', d: '青铜神树 / 黄金面具主题角色外观' },
        { t: '剧情玩法', d: '加入古蜀解谜副本，登录页打通' },
        { t: '线下快闪', d: '游戏 × 三星堆新馆联合限定夜场' }
      ]
    },
    { id: 'bx', name: '哈尔滨 · 冰雪大世界',
      score: 84, verdict: '冬季档黄金窗口，强季节性强破圈力，建议绑定文旅局共同投入。',
      verdictType: 'go',
      dims: [
        { lbl: '当前热度', v: 90 }, { lbl: '调性契合', v: 76 },
        { lbl: '合作成本', v: 60 }, { lbl: '玩家声量', v: 88 }, { lbl: '政府支持', v: 92 }
      ],
      opp: ['哈尔滨市政府预算明确，预算 3000 万级', '冰雪宇宙概念可复用至其他城市'],
      risk: ['档期仅冬季，错过即等明年', '建造成本与天气依赖度高'],
      plays: [
        { t: '冰雪皮肤', d: '限定主题外观 + 雪原副本' },
        { t: '门票联动', d: '游戏内任务兑换实景门票' },
        { t: '城市营销', d: '机场/高铁站 × 游戏 IP 大装置' }
      ]
    },
    { id: 'xp', name: '泉州 · 蟳埔簪花',
      score: 79, verdict: '低成本高 ROI 的女性向爆款，适合作为短平快的快闪型联动。',
      verdictType: 'go',
      dims: [
        { lbl: '当前热度', v: 88 }, { lbl: '调性契合', v: 80 },
        { lbl: '合作成本', v: 92 }, { lbl: '玩家声量', v: 70 }, { lbl: '政府支持', v: 76 }
      ],
      opp: ['女性玩家高契合度赛道', '区政府可提供达人池与拍摄基地'],
      risk: ['热度可能在 6 个月内回落', '需平衡商业化与非遗保护'],
      plays: [
        { t: '簪花外观', d: '上线女性向头饰 / 时装' },
        { t: '探店共创', d: '与本地达人共创内容矩阵' },
        { t: 'KOL 巡游', d: '游戏 IP 簪花主题 City Walk' }
      ]
    }
  ]
};

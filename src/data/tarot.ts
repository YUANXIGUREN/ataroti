import { TarotCard } from '../types';

export const TAROT_CARDS: TarotCard[] = [
  // MAJOR ARCANA (0-21)
  {
    id: 0,
    name: "愚人",
    englishName: "The Fool",
    type: "major",
    value: 0,
    uprightKeywords: ["新开始", "自由", "自发性", "信仰", "纯真"],
    reversedKeywords: ["鲁莽", "冒险", "疏忽", "迟疑", "缺乏责任"],
    element: "spirit",
    astrology: "天王星",
    meaning: "象征着全新的旅程、冒险以及未知的可能性。像一个孩子一样，怀揣信心向前迈步。"
  },
  {
    id: 1,
    name: "魔术师",
    englishName: "The Magician",
    type: "major",
    value: 1,
    uprightKeywords: ["意志力", "创造力", "显化", "专注", "掌控力"],
    reversedKeywords: ["幻觉", "欺骗", "未开发的潜能", "规划不周", "操纵"],
    element: "air",
    astrology: "水星",
    meaning: "连接天地的通道，象征着利用你内在的资源和工具去显化你的理想与目标。"
  },
  {
    id: 2,
    name: "女祭司",
    englishName: "The High Priestess",
    type: "major",
    value: 2,
    uprightKeywords: ["直觉", "潜意识", "神秘", "内在智慧", "神圣女性"],
    reversedKeywords: ["忽视直觉", "表面化", "隐藏动机", "内心冲突"],
    element: "water",
    astrology: "月亮",
    meaning: "静默与智慧的守护者，代表着退回到内心、倾听神秘的直觉与潜意识的呼唤。"
  },
  {
    id: 3,
    name: "皇后",
    englishName: "The Empress",
    type: "major",
    value: 3,
    uprightKeywords: ["丰盛", "自然", "母爱", "感官体验", "创造力"],
    reversedKeywords: ["创造力阻滞", "依赖他人", "过度控制", "匮乏感"],
    element: "earth",
    astrology: "金星",
    meaning: "大地之母的化身，象征着丰饶的生命力、爱、艺术繁荣和温暖的滋养力量。"
  },
  {
    id: 4,
    name: "皇帝",
    englishName: "The Emperor",
    type: "major",
    value: 4,
    uprightKeywords: ["权威", "秩序", "结构", "保护", "理性"],
    reversedKeywords: ["专制", "严苛", "缺乏控制", "死板", "低效率"],
    element: "fire",
    astrology: "白羊座",
    meaning: "稳定的基石。代表着秩序的力量、现实中的控制力以及通过纪律构建的社会结构。"
  },
  {
    id: 5,
    name: "教皇",
    englishName: "The Hierophant",
    type: "major",
    value: 5,
    uprightKeywords: ["传统", "精神导师", "信仰", "遵循社会规范", "求知"],
    reversedKeywords: ["叛逆", "挑战教条", "新异思想", "不循常规"],
    element: "earth",
    astrology: "金牛座",
    meaning: "精神的引领者。关于哲学、道德、传统与教育。引导个体在主流架构中寻找意义。"
  },
  {
    id: 6,
    name: "恋人",
    englishName: "The Lovers",
    type: "major",
    value: 6,
    uprightKeywords: ["爱", "和谐", "人际关系", "对齐价值观", "重要选择"],
    reversedKeywords: ["不和谐", "逃避选择", "关系不平衡", "自我反省"],
    element: "air",
    astrology: "双子座",
    meaning: "关于两性间的吸引与融合，也暗示了人生路口必须要作出的、遵循内心的双重选择。"
  },
  {
    id: 7,
    name: "战车",
    englishName: "The Chariot",
    type: "major",
    value: 7,
    uprightKeywords: ["意志力", "胜利", "决心", "克服障碍", "自律"],
    reversedKeywords: ["失去方向", "失控", "攻击性", "受挫", "一意孤行"],
    element: "water",
    astrology: "巨蟹座",
    meaning: "用意志驯服矛盾的阻力，坚定执着地驾驭一切困难，朝着确定的成功方向飞驰。"
  },
  {
    id: 8,
    name: "力量",
    englishName: "Strength",
    type: "major",
    value: 8,
    uprightKeywords: ["内在力量", "勇气", "耐心", "温柔的控制", "同理心"],
    reversedKeywords: ["自我怀疑", "虚弱", "滥用权力", "失控的激情"],
    element: "fire",
    astrology: "狮子座",
    meaning: "以柔克刚的极致典范。展现对内在情绪和外界野兽本能的接纳、宽容和慈悲控制。"
  },
  {
    id: 9,
    name: "隐士",
    englishName: "The Hermit",
    type: "major",
    value: 9,
    uprightKeywords: ["内省", "寻找导师", "自我觉醒", "独处", "审慎"],
    reversedKeywords: ["孤独", "隐蔽过度", "拒绝退让", "偏执"],
    element: "earth",
    astrology: "处女座",
    meaning: "独行者。提着心灵的小灯在黑暗中沉思、探索，寻求终极的真理和生命的内省契机。"
  },
  {
    id: 10,
    name: "命运之轮",
    englishName: "Wheel of Fortune",
    type: "major",
    value: 10,
    uprightKeywords: ["转变", "命运", "好运", "关键转折点", "机遇"],
    reversedKeywords: ["坏脾气", "抗拒变化", "霉运", "打破循环的契机"],
    element: "spirit",
    astrology: "木星",
    meaning: "生命无尽的变化循环。高处有时低处有时，告诉我们要顺应天命，懂得事物周期的道理。"
  },
  {
    id: 11,
    name: "正义",
    englishName: "Justice",
    type: "major",
    value: 11,
    uprightKeywords: ["公正", "真理", "因果报应", "法律事务", "权衡责任"],
    reversedKeywords: ["不公", "逃避因果", "偏见", "拒绝认错"],
    element: "air",
    astrology: "天秤座",
    meaning: "一柄利剑与天平，代表着无偏见的澄澈、理智的裁决和对客观真理的坚守。"
  },
  {
    id: 12,
    name: "倒吊人",
    englishName: "The Hanged Man",
    type: "major",
    value: 12,
    uprightKeywords: ["换个视角", "牺牲", "暂停", "臣服", "释放执念"],
    reversedKeywords: ["拖延", "抗拒臣服", "虚无的牺牲", "寻找出口"],
    element: "water",
    astrology: "海王星",
    meaning: "以倒悬的姿态展现宁静。并非受难，而是自愿停驻，从而获得独特的内在觉察视界。"
  },
  {
    id: 13,
    name: "死神",
    englishName: "Death",
    type: "major",
    value: 13,
    uprightKeywords: ["终结", "蜕变", "断舍离", "深刻改变", "新生命"],
    reversedKeywords: ["抗拒改变", "停滞不前", "依恋过去", "逃避重生"],
    element: "water",
    astrology: "天蝎座",
    meaning: "老旧结构的彻底消亡。它是新生必须跨越的门槛，带着不破不立、涅槃重组的力量。"
  },
  {
    id: 14,
    name: "节制",
    englishName: "Temperance",
    type: "major",
    value: 14,
    uprightKeywords: ["平衡", "和谐", "融合", "耐心", "炼金与升华"],
    reversedKeywords: ["失衡", "极端", "冲突", "没有耐心", "难以调和"],
    element: "fire",
    astrology: "射手座",
    meaning: "双杯之间循环流动的水流，代表圣洁的炼金过程，将不同元素融合成完美的协调之美。"
  },
  {
    id: 15,
    name: "恶魔",
    englishName: "The Devil",
    type: "major",
    value: 15,
    uprightKeywords: ["执念", "物质束缚", "成瘾", "阴暗面", "假象限制"],
    reversedKeywords: ["觉醒", "重获自由", "打破枷锁", "探寻阴影"],
    element: "earth",
    astrology: "土星",
    meaning: "被物质或是欲望的锁链锁住。警示我们要察觉内心的恐惧与贪婪，打破虚假的幻境。"
  },
  {
    id: 16,
    name: "高塔",
    englishName: "The Tower",
    type: "major",
    value: 16,
    uprightKeywords: ["骤变", "崩塌", "觉醒", "启示", "洗礼般的痛楚"],
    reversedKeywords: ["推迟风暴", "侥幸逃突", "对真相的恐惧", "余波未尽"],
    element: "fire",
    astrology: "火星",
    meaning: "电闪雷鸣击碎虚伪大厦。惊心动魄的毁灭带来了从虚假秩序中彻底挣脱的澄空与真实。"
  },
  {
    id: 17,
    name: "星星",
    englishName: "The Star",
    type: "major",
    value: 17,
    uprightKeywords: ["希望", "信心", "疗愈", "精神启迪", "宁静"],
    reversedKeywords: ["失去信心", "沮丧", "不切实际", "怀疑自我价值"],
    element: "air",
    astrology: "水瓶座",
    meaning: "暴风雨后的清泉与繁星。倾注着生命的纯洁洗礼之泉，带来无限宽慰、希望与能量治愈。"
  },
  {
    id: 18,
    name: "月亮",
    englishName: "The Moon",
    type: "major",
    value: 18,
    uprightKeywords: ["不安", "幻觉", "恐惧", "迷茫", "潜意识投影"],
    reversedKeywords: ["拨云见日", "真相显现", "缓解恐惧", "直面不安"],
    element: "water",
    astrology: "双鱼座",
    meaning: "月光清冷幽邃，引出林间的狼与坚执。象征迷茫的夜路中遭遇情绪、本能的不安与梦境纠葛。"
  },
  {
    id: 19,
    name: "太阳",
    englishName: "The Sun",
    type: "major",
    value: 19,
    uprightKeywords: ["活力", "喜悦", "成功", "真理", "生命力"],
    reversedKeywords: ["暂时的阻碍", "过度自负", "缺乏热情", "阴天"],
    element: "fire",
    astrology: "太阳",
    meaning: "万物生长的光芒。代表纯真无瑕的快乐、无比灿烂的前程和不可阻挡的自我彰显之光。"
  },
  {
    id: 20,
    name: "审判",
    englishName: "Judgement",
    type: "major",
    value: 20,
    uprightKeywords: ["觉醒", "召唤", "救赎", "深层决策", "清理过往"],
    reversedKeywords: ["自我怀疑", "迟疑不决", "抗拒天意", "逃避因果"],
    element: "spirit",
    astrology: "冥王星",
    meaning: "天使吹响集结号，召唤亡魂重生。代表审视过去的种种，迎接属于你的至高精神感召与洗涤。"
  },
  {
    id: 21,
    name: "世界",
    englishName: "The World",
    type: "major",
    value: 21,
    uprightKeywords: ["圆满", "完成", "旅程终点", "大一统", "成功"],
    reversedKeywords: ["未完之局", "拼图缺失", "抗拒完成", "中途受阻"],
    element: "spirit",
    astrology: "土星",
    meaning: "舞者在生命桂圈中轻舞飞扬。象征灵魂旅程的完美闭环、前所未有的自由喜乐与全面统合。"
  },

  // MINOR ARCANA - WANDS (id 22-35, value 1-14)
  {
    id: 22, name: "权杖首牌", englishName: "Ace of Wands", type: "minor", suit: "wands", value: 1,
    uprightKeywords: ["创新灵感", "行动激情", "冒险火花", "纯阳伟力"],
    reversedKeywords: ["缺乏活力", "延误阻滞", "目标模糊", "创意流产"],
    element: "fire", astrology: "火象星座",
    meaning: "漫天灰烬中攥住燃烧的权杖，代表强烈、炽热的主动权和开创原野的无穷精力。"
  },
  {
    id: 23, name: "权杖二", englishName: "Two of Wands", type: "minor", suit: "wands", value: 2,
    uprightKeywords: ["宏伟愿景", "规划布局", "出国远行", "迈出城堡"],
    reversedKeywords: ["故步自封", "缺乏远见", "前途未卜", "犹豫不决"],
    element: "fire", astrology: "火星在白羊座",
    meaning: "手中握着地球仪俯视广袤星海，代表心中有了伟大的图景，却正处于跨出边界前的权衡时刻。"
  },
  {
    id: 24, name: "权杖三", englishName: "Three of Wands", type: "minor", suit: "wands", value: 3,
    uprightKeywords: ["向外扩张", "远见卓识", "等待帆影", "合作成功"],
    reversedKeywords: ["计划拖宕", "期望落空", "视野局限", "退守防线"],
    element: "fire", astrology: "太阳在白羊座",
    meaning: "船只载满希望驶入夜幕，代表远望自己的劳动成果正在化为势能，事业即将迎来突破性的国际/外接契机。"
  },
  {
    id: 25, name: "权杖四", englishName: "Four of Wands", type: "minor", suit: "wands", value: 4,
    uprightKeywords: ["欢庆凯旋", "稳固根基", "美满和谐", "安顿家园"],
    reversedKeywords: ["暂缓庆祝", "家庭摩擦", "根基不稳", "缺乏包容"],
    element: "fire", astrology: "金星在狮子座",
    meaning: "四根扎根土地的花环权杖承载着城堡的欢愉。代表一个阶段性梦想的完美闭环，值得你高歌欢庆。"
  },
  {
    id: 26, name: "权杖五", englishName: "Five of Wands", type: "minor", suit: "wands", value: 5,
    uprightKeywords: ["竞争搏斗", "杂乱无序", "表达碰撞", "脑力激荡"],
    reversedKeywords: ["逃避冲突", "内讧熄火", "达成协议", "无益竞争"],
    element: "fire", astrology: "土星在狮子座",
    meaning: "少年们挥舞棒棍进行善意的推搡较量，代表你的思绪或人际关系正面临嘈杂意见和良性竞争。"
  },
  {
    id: 27, name: "权杖六", englishName: "Six of Wands", type: "minor", suit: "wands", value: 6,
    uprightKeywords: ["胜利重归", "备受赞誉", "建立自信", "收获荣誉"],
    reversedKeywords: ["落败沮丧", "自鸣得意", "流于表面", "名誉磨损"],
    element: "fire", astrology: "木星在狮子座",
    meaning: "骑手佩戴月桂花冠受众人拥护凯旋。代表你的坚忍和才华已被外界看到，迎来了属于你的高光时刻。"
  },
  {
    id: 28, name: "权杖七", englishName: "Seven of Wands", type: "minor", suit: "wands", value: 7,
    uprightKeywords: ["捍卫立场", "独立攻防", "面对挑战", "占据高地"],
    reversedKeywords: ["精疲力竭", "临阵妥协", "难以支持", "主动放弃"],
    element: "fire", astrology: "火星在射手座",
    meaning: "高处孤身抵御六根权杖的突袭。代表即使举步维艰饱受争议，也要昂首捍卫你的选择与尊严。"
  },
  {
    id: 29, name: "权杖八", englishName: "Eight of Wands", type: "minor", suit: "wands", value: 8,
    uprightKeywords: ["极速流动", "讯息回响", "执行神速", "风暴突破"],
    reversedKeywords: ["因急出错", "飞投延滞", "能量耗竭", "不速消息"],
    element: "fire", astrology: "水星在射手座",
    meaning: "八根巨杖如闪电划破星穹。代表事情将以超乎想象的速度解决，回音与信使已在飞奔前来的路上。"
  },
  {
    id: 30, name: "权杖九", englishName: "Nine of Wands", type: "minor", suit: "wands", value: 9,
    uprightKeywords: ["终极戒备", "复元修复", "最后关卡", "不屈防御"],
    reversedKeywords: ["防线失守", "精力透支", "一蹶不振", "拒绝配合"],
    element: "fire", astrology: "月亮在射手座",
    meaning: "包扎伤口的士兵在墙边警惕凝望。暗示你已千锤百炼，虽然疲惫不堪，但胜利就差最后一班岗的坚持。"
  },
  {
    id: 31, name: "权杖十", englishName: "Ten of Wands", type: "minor", suit: "wands", value: 10,
    uprightKeywords: ["重负难当", "身心俱疲", "独自搬运", "责任枷锁"],
    reversedKeywords: ["分流卸担", "责任崩塌", "学会放手", "劳累暴毙"],
    element: "fire", astrology: "土星在射手座",
    meaning: "弯着腰步履维艰搬运沉重的十根权杖，代表责任和承诺已榨干你最后一滴精气，需警惕盲目付出。"
  },
  {
    id: 32, name: "权杖侍从", englishName: "Page of Wands", type: "minor", suit: "wands", value: 11,
    uprightKeywords: ["新晋探索", "好学赤子", "好奇使者", "创意灵感"],
    reversedKeywords: ["虎头蛇尾", "流于空谈", "延滞不前", "缺乏耐心"],
    element: "fire", astrology: "火象星座侍从",
    meaning: "少年于沙漠里满怀热忱盯着权杖顶的嫩芽，代表着带有玩心、纯粹而生机勃勃的新生创意萌芽。"
  },
  {
    id: 33, name: "权杖骑士", englishName: "Knight of Wands", type: "minor", suit: "wands", value: 12,
    uprightKeywords: ["快马扬鞭", "豪迈冲锋", "执行无畏", "冒险先锋"],
    reversedKeywords: ["鲁莽闯祸", "无序暴躁", "半途折回", "虚火上浮"],
    element: "fire", astrology: "火象星座骑士",
    meaning: "身披火蜥蜴战服在赤地狂奔，代表一种停不下来、誓要燃尽一切的无上推进勇气，但需防范暴躁性急。"
  },
  {
    id: 34, name: "权杖女王", englishName: "Queen of Wands", type: "minor", suit: "wands", value: 13,
    uprightKeywords: ["万丈光芒", "自信开朗", "社群核心", "魅力统御"],
    reversedKeywords: ["过度虚荣", "嫉妒控制", "情绪暴躁", "自以为是"],
    element: "fire", astrology: "火象星座女王",
    meaning: "端坐向日葵宝座并配有慵懒黑猫。代表着以极其阳光温暖的个人魅力征服环境、掌握情绪的杰出女性。"
  },
  {
    id: 35, name: "权杖国王", englishName: "King of Wands", type: "minor", suit: "wands", value: 14,
    uprightKeywords: ["深谋远虑", "威严领袖", "开创时代", "精神支柱"],
    reversedKeywords: ["独裁专制", "刚愎自用", "行事冲动", "失去理智"],
    element: "fire", astrology: "火象星座国王",
    meaning: "雄狮环抱的烈阳君主。代表极致的人格魅力、不容置疑的力量掌控，以及推动全局落地的无上宏伟愿景。"
  },

  // MINOR ARCANA - CUPS (id 36-49, value 1-14)
  {
    id: 36, name: "圣杯首牌", englishName: "Ace of Cups", type: "minor", suit: "cups", value: 1,
    uprightKeywords: ["爱流涌动", "心灵充盈", "全新关系", "直觉疗愈"],
    reversedKeywords: ["情感枯竭", "直觉关闭", "沟通受阻", "单相思"],
    element: "water", astrology: "水象星座",
    meaning: "五道喷泉落入静谧莲池，白鸽携带着圣餐洗礼。象征着无穷的情感滋养、爱之开端和潜意识的完全苏醒。"
  },
  {
    id: 37, name: "圣杯二", englishName: "Two of Cups", type: "minor", suit: "cups", value: 2,
    uprightKeywords: ["双向奔赴", "彼此互补", "契约联姻", "灵魂契合"],
    reversedKeywords: ["关系破裂", "无法互信", "冷产摩擦", "单向牺牲"],
    element: "water", astrology: "金星在巨蟹座",
    meaning: "男女深情举杯对望，头顶升起赫尔墨斯权杖。代表超越一切外在形式的心灵共鸣与真挚互利的平等连接。"
  },
  {
    id: 38, name: "圣杯三", englishName: "Three of Cups", type: "minor", suit: "cups", value: 3,
    uprightKeywords: ["欢聚共舞", "姐妹情谊", "欢呼丰收", "社群支持"],
    reversedKeywords: ["三人纠葛", "过度社交", "荒废本职", "情感疏离"],
    element: "water", astrology: "水星在巨蟹座",
    meaning: "三位身穿华服的女性相举金杯快乐共舞。代表在温馨、高支持力的友情或圈子内，获得充裕的情绪疗愈。"
  },
  {
    id: 39, name: "圣杯四", englishName: "Four of Cups", type: "minor", suit: "cups", value: 4,
    uprightKeywords: ["百无聊赖", "不愿理会", "闭锁防御", "忽略神启"],
    reversedKeywords: ["重新清醒", "迎接机会", "结束沉思", "开启心扉"],
    element: "water", astrology: "月亮在巨蟹座",
    meaning: "树下双臂紧扣的青年无视云朵送来的第四个圣杯。代表陷入情感怠倦期，由于保护过度而对现状感到窒息无聊。"
  },
  {
    id: 40, name: "圣杯五", englishName: "Five of Cups", type: "minor", suit: "cups", value: 5,
    uprightKeywords: ["痛失所望", "深沉懊悔", "一叶障目", "关系破碎"],
    reversedKeywords: ["直面伤口", "看到余留", "释怀过去", "重获力量"],
    element: "water", astrology: "火星在天蝎座",
    meaning: "黑色斗篷里垂头哭泣，身旁打翻了三个杯子，却漏看身后伫立的另外两个满杯。代表不要由于执着痛苦而错失当下美好的转机。"
  },
  {
    id: 41, name: "圣杯六", englishName: "Six of Cups", type: "minor", suit: "cups", value: 6,
    uprightKeywords: ["重温旧梦", "童真纯洁", "旧友相逢", "温柔庇护"],
    reversedKeywords: ["沉溺过去", "抗拒成长", "逃避现实", "斩断旧缘"],
    element: "water", astrology: "太阳在天蝎座",
    meaning: "在盛满花草的古堡里，少年温柔地将金杯赠与小女孩。代表极度单纯、纯洁的爱与慷慨，是抚平现实刀山火海的温暖暖流。"
  },
  {
    id: 42, name: "圣杯七", englishName: "Seven of Cups", type: "minor", suit: "cups", value: 7,
    uprightKeywords: ["万千幻想", "多重选择", "海市蜃楼", "贪多成空"],
    reversedKeywords: ["迷茫看穿", "认清目标", "脚踏实地", "选择落地"],
    element: "water", astrology: "金星在天蝎座",
    meaning: "七个圣杯高悬在飘渺迷雾中，分别盛着珠宝、桂冠、恶魔和怪物。代表诱惑重重的多向抉择，提醒你看清欲望背后的虚假外表。"
  },
  {
    id: 43, name: "圣杯八", englishName: "Eight of Cups", type: "minor", suit: "cups", value: 8,
    uprightKeywords: ["深夜弃杯", "毅然追寻", "寻找真理", "情感抽离"],
    reversedKeywords: ["踟蹰不前", "不甘放弃", "回到旧巢", "妥协现状"],
    element: "water", astrology: "土星在双鱼座",
    meaning: "在皓月当空下，旅人踏碎荒原，转头离开垒得高高的八个金杯。代表断舍离老旧物质享受，追寻崇高精神家园的决断之旅。"
  },
  {
    id: 44, name: "圣杯九", englishName: "Nine of Cups", type: "minor", suit: "cups", value: 9,
    uprightKeywords: ["物质傲人", "自鸣得意", "愿望达成", "独享愉悦"],
    reversedKeywords: ["内心匮乏", "暴饮暴食", "过度放纵", "虚伪炫耀"],
    element: "water", astrology: "木星在双鱼座",
    meaning: "胖胖的商人抱臂坐在九个弧形拱卫的圣杯前含笑吟吟。代表物质与情感体验的全面丰收，是极度自我宽慰与舒缓的“心想事成”。"
  },
  {
    id: 45, name: "圣杯十", englishName: "Ten of Cups", type: "minor", suit: "cups", value: 10,
    uprightKeywords: ["群星拥护", "天伦之乐", "终极幸福", "心灵归宿"],
    reversedKeywords: ["家庭破裂", "代沟割裂", "缺乏共识", "期待落空"],
    element: "water", astrology: "火星在双鱼座",
    meaning: "彩虹下男女相拥起舞，身旁两个快乐孩童。十个金杯在云端彩虹中闪耀，代表灵魂追寻最终极的圆满与无上宁静归巢。"
  },
  {
    id: 46, name: "圣杯侍从", englishName: "Page of Cups", type: "minor", suit: "cups", value: 11,
    uprightKeywords: ["情感直觉", "艺术悟性", "温婉好奇", "好消息来临"],
    reversedKeywords: ["玻璃心碎", "耽于幻想", "情绪操纵", "创意枯竭"],
    element: "water", astrology: "水象星座侍从",
    meaning: "水汽氤氲中，华衣少年讶异注视着从杯中探出头来对话的鱼。象征极富直觉浪漫天分、极温柔而敏感的艺术萌动。"
  },
  {
    id: 47, name: "圣杯骑士", englishName: "Knight of Cups", type: "minor", suit: "cups", value: 12,
    uprightKeywords: ["情感使者", "温柔追求", "邀约艺术", "极致白马"],
    reversedKeywords: ["虚情假意", "情绪泛滥", "见异思迁", "逃避现实"],
    element: "water", astrology: "水象星座骑士",
    meaning: "白马在溪泉上温和端步，骑士捧杯眼神朦胧。代表手拿情感、梦想或美妙邀约款款走来的治愈力量，如林泉拂面。"
  },
  {
    id: 48, name: "圣杯女王", englishName: "Queen of Cups", type: "minor", suit: "cups", value: 13,
    uprightKeywords: ["直觉无双", "慈悲母性", "情感抚慰", "移情共感"],
    reversedKeywords: ["容易倒退", "神经紧绷", "情绪挟持", "自我感伤"],
    element: "water", astrology: "水象星座女王",
    meaning: "海潮之畔凝望华丽关闭的圣餐金杯。代表能够完全同理万物、接纳一切情绪伤痕的高维疗愈直觉之海。"
  },
  {
    id: 49, name: "圣杯国王", englishName: "King of Cups", type: "minor", suit: "cups", value: 14,
    uprightKeywords: ["情感定海", "睿智包容", "心理顾问", "情绪大师"],
    reversedKeywords: ["情感虚伪", "成瘾逃避", "狡猾欺瞒", "独裁冷漠"],
    element: "water", astrology: "水象星座国王",
    meaning: "狂海风浪中，国王端坐于海浪之上的浮石宝座，情绪安然。代表能极好驾驭欲望风暴，用睿智与极深包容照拂他人的领袖。"
  },

  // MINOR ARCANA - SWORDS (id 50-63, value 1-14)
  {
    id: 50, name: "宝剑首牌", englishName: "Ace of Swords", type: "minor", suit: "swords", value: 1,
    uprightKeywords: ["理智澄澈", "突破挑战", "极致锋芒", "言语利刃"],
    reversedKeywords: ["思维混乱", "沟通受阻", "决策失误", "暴力倾向"],
    element: "air", astrology: "风象星座",
    meaning: "白云巨手稳握指向宇宙王冠的锋利宝剑，周围缠绕桂枝。象征着极其冷静的真理裁决、突破困惑的斩钉利刃。"
  },
  {
    id: 51, name: "宝剑二", englishName: "Two of Swords", type: "minor", suit: "swords", value: 2,
    uprightKeywords: ["内心挣扎", "闭锁僵局", "切断视线", "理智逃避"],
    reversedKeywords: ["走出僵局", "被迫面对", "真相浮现", "情绪崩塌"],
    element: "air", astrology: "月亮在天秤座",
    meaning: "蒙眼女人端坐海边，双手执双剑交叉护胸。代表面对选择时极深的戒备，用绝对理智筑起心网，假装视而不见。"
  },
  {
    id: 52, name: "宝剑三", englishName: "Three of Swords", type: "minor", suit: "swords", value: 3,
    uprightKeywords: ["穿心痛苦", "情感重创", "悲凉离别", "乌云密布"],
    reversedKeywords: ["创痛缓解", "走出阴影", "抑郁释放", "宽恕自我"],
    element: "air", astrology: "土星在天秤座",
    meaning: "狂风暴雨中，硕大的红心被三柄白刃交错刺穿。代表内心正在忍受无处释放、刻骨铭心的精神创伤与失落体验，需要被哭泣释放。"
  },
  {
    id: 53, name: "宝剑四", englishName: "Four of Swords", type: "minor", suit: "swords", value: 4,
    uprightKeywords: ["停战假憩", "冥想自愈", "退出烦嚣", "能量重置"],
    reversedKeywords: ["重归红尘", "倦怠苏醒", "过度紧绷", "被迫应战"],
    element: "air", astrology: "木星在天秤座",
    meaning: "墓室里石棺上的骑士虔诚合十，三柄剑挂在壁，一柄剑枕在身旁。代表灵魂经受剧痛后的自愿封闭期，静养才是唯一的解药。"
  },
  {
    id: 54, name: "宝剑五", englishName: "Five of Swords", type: "minor", suit: "swords", value: 5,
    uprightKeywords: ["两败俱伤", "空洞胜利", "骄枉过正", "人际破裂"],
    reversedKeywords: ["追求和解", "结束冲突", "重拾信任", "暗箭难防"],
    element: "air", astrology: "金星在水瓶座",
    meaning: "狂乱天幕下，胜利者得意搜刮散落地下的败中败。代表在言语或名誉战中虽然辩赢了，却输掉了一切真心，实是虚伪空虚之果。"
  },
  {
    id: 55, name: "宝剑六", englishName: "Six of Swords", type: "minor", suit: "swords", value: 6,
    uprightKeywords: ["暗渡平静", "渡过难关", "伤痛迁徙", "低调前行"],
    reversedKeywords: ["寸步难行", "重卷风暴", "不肯舍弃", "困难重重"],
    element: "air", astrology: "水星在水瓶座",
    meaning: "船夫摇动落满六柄沉剑的孤船向彼岸前行，船上一对蜷缩相依的哀恸男女。代表纵使遍体鳞伤，生命之气流仍在带着你悄悄渡往避风港。"
  },
  {
    id: 56, name: "宝剑七", englishName: "Seven of Swords", type: "minor", suit: "swords", value: 7,
    uprightKeywords: ["暗中使用奇招", "孤身自保", "瞒天过海", "策略博弈"],
    reversedKeywords: ["马脚尽显", "反受其害", "回归诚信", "良心自谴"],
    element: "air", astrology: "月亮在水瓶座",
    meaning: "盗宝贼蹑手蹑脚搬运五柄宝剑离开，回头看另外被留着的两剑。代表着由于害怕直面阻碍而利用迂回试探、单打独斗策略求生存的处境。"
  },
  {
    id: 57, name: "宝剑八", englishName: "Eight of Swords", type: "minor", suit: "swords", value: 8,
    uprightKeywords: ["自我作茧", "画地为牢", "思维限制", "假作无助"],
    reversedKeywords: ["冲破牢笼", "重见天日", "思想解放", "自主觉悟"],
    element: "air", astrology: "木星在双子座",
    meaning: "被松垮捆绑、蒙着双眼包围在八柄宝剑中间的女人。脚下是一汪浅水。暗示所有痛苦与无路可逃皆是头脑设置的幻象限制，抬脚其实就能走开。"
  },
  {
    id: 58, name: "宝剑九", englishName: "Nine of Swords", type: "minor", suit: "swords", value: 9,
    uprightKeywords: ["深夜梦魇", "焦虑绝望", "脑内恐慌", "负罪阴霾"],
    reversedKeywords: ["噩梦惊醒", "释然释怀", "驱散乌云", "主动寻求慰藉"],
    element: "air", astrology: "火星在双子座",
    meaning: "在九柄巨剑悬压的黑暗卧室，女子在床上痛苦地抱头惊哭。代表着极其沉重的焦虑、头脑过度分析恐惧所带给肉体的创痛性打击。"
  },
  {
    id: 59, name: "宝剑十", englishName: "Ten of Swords", type: "minor", suit: "swords", value: 10,
    uprightKeywords: ["谷底解脱", "最极打击", "痛感终结", "晨曦微露"],
    reversedKeywords: ["死而复生", "伤后重生", "拖延挣扎", "余生重建"],
    element: "air", astrology: "太阳在双子座",
    meaning: "俯卧大地，背部被插满十根宝剑，地平线升起一抹万物苏醒的黄金晨晖。代表生命承受了无以复加的最极终结处，否极泰来，暗夜既然已尽，天即将亮。"
  },
  {
    id: 60, name: "宝剑侍从", englishName: "Page of Swords", type: "minor", suit: "swords", value: 11,
    uprightKeywords: ["思维机敏", "信息搜索", "心智戒备", "言辞试探"],
    reversedKeywords: ["八卦长舌", "空谈空想", "偏狭偏激", "刺头作风"],
    element: "air", astrology: "风象星座侍从",
    meaning: "少年双手抗剑站立在狂飞疾云的风暴高台上。代表你正用极高智商、怀疑的态度打量外在，虽机密却容易由于过于尖锐而防民防心。"
  },
  {
    id: 61, name: "宝剑骑士", englishName: "Knight of Swords", type: "minor", suit: "swords", value: 12,
    uprightKeywords: ["大刀阔斧", "狂怒冲撞", "极速思考", "决死捍卫"],
    reversedKeywords: ["智商下线", "行事冲动", "思维狂妄", "一地鸡毛"],
    element: "air", astrology: "风象星座骑士",
    meaning: "长空雷雨交加，骑士执剑策马在云海里笔直冲刺。代表无往而不利的名誉决死出征和利刃行动，但须谨防伤人一千，自损八百的急躁与尖酸。"
  },
  {
    id: 62, name: "宝剑女王", englishName: "Queen of Swords", type: "minor", suit: "swords", value: 13,
    uprightKeywords: ["理智透视", "言辞冷峻", "孤高清傲", "悲伤智慧"],
    reversedKeywords: ["尖酸刻薄", "冷酷无情", "自怨自哀", "封闭冷眼"],
    element: "air", astrology: "风象星座女王",
    meaning: "云端王座之上，女王面戴轻霜高举单手，眼神透露洞若观火的冷静。代表经历过情感磨难后，用极度清澈、严明理智包裹自我的智慧独立女性。"
  },
  {
    id: 63, name: "宝剑国王", englishName: "King of Swords", type: "minor", suit: "swords", value: 14,
    uprightKeywords: ["裁决权威", "客观理性", "铁血手腕", "逻辑巨擘"],
    reversedKeywords: ["暴君独裁", "缺乏同理", "冷血手段", "逻辑混乱"],
    element: "air", astrology: "风象星座国王",
    meaning: "端坐王座，利剑直插穹苍。眼神毫无怜悯唯有洞见和法则。代表在任何混乱大局中都能一针见血剖析真相的思维最终掌控者。"
  },

  // MINOR ARCANA - PENTACLES (id 64-77, value 1-14)
  {
    id: 64, name: "星币首牌", englishName: "Ace of Pentacles", type: "minor", suit: "pentacles", value: 1,
    uprightKeywords: ["物质机缘", "富足开端", "繁荣根基", "身体馈赠"],
    reversedKeywords: ["财富流失", "投资不当", "根基动摇", "过度抠门"],
    element: "earth", astrology: "土象星座",
    meaning: "云中金手捧着布满符文的硕大星币，下方花园繁花盛开。代表着最扎实、丰硕、可落地的资本/财富/事业或健康大门正在敞开。"
  },
  {
    id: 65, name: "星币二", englishName: "Two of Pentacles", type: "minor", suit: "pentacles", value: 2,
    uprightKeywords: ["多重平衡", "极力协调", "财务循环", "随波游玩"],
    reversedKeywords: ["失衡崩溃", "债务赤字", "精力分散", "焦头烂额"],
    element: "earth", astrology: "木星在摩羯座",
    meaning: "船只在狂浪颠簸，青年在沙滩上像踩独木轮一样轻松抛耍两枚无限相连的星币。代表在多任务重压中施展杂耍艺术，极力维持现状的平衡。"
  },
  {
    id: 66, name: "星币三", englishName: "Three of Pentacles", type: "minor", suit: "pentacles", value: 3,
    uprightKeywords: ["精雕细作", "团队协作", "匠人精神", "实力筑基"],
    reversedKeywords: ["粗制滥造", "分工内讧", "缺乏资质", "不屑合作"],
    element: "earth", astrology: "火星在摩羯座",
    meaning: "雕刻匠人在修道院的高台精美凿刻圣殿，教士出神见证。代表你在某门专业技艺、业务中深受认可，迈向强强联手筑基的大好契机。"
  },
  {
    id: 67, name: "星币四", englishName: "Four of Pentacles", type: "minor", suit: "pentacles", value: 4,
    uprightKeywords: ["死守疆土", "财富控制", "保守求稳", "封闭抠门"],
    reversedKeywords: ["学会释怀", "松懈防御", "控制崩溃", "盲目花费"],
    element: "earth", astrology: "太阳在摩羯座",
    meaning: "男子紧抱、脚踩、头顶一共四枚星币死死捍卫，身后是一座冷淡冰冷的城市。代表过度死守已有安全感，因恐惧失去而抗拒任何流动的枷锁。"
  },
  {
    id: 68, name: "星币五", englishName: "Five of Pentacles", type: "minor", suit: "pentacles", value: 5,
    uprightKeywords: ["物质寒冬", "孤苦流离", "匮乏难关", "忽略庇护"],
    reversedKeywords: ["寒残消减", "重获港湾", "结束贫困", "开始自救"],
    element: "earth", astrology: "水星在金牛座",
    meaning: "暴风雪的寒夜，两个伤残跛脚的流浪汉在彩色教堂窗户下相互攀爬前行。代表正处于经济或人际的至暗冰霜期，却因一叶障目而忽略了身旁的温暖救济所。"
  },
  {
    id: 69, name: "星币六", englishName: "Six of Pentacles", type: "minor", suit: "pentacles", value: 6,
    uprightKeywords: ["慷慨恩施", "资源分流", "资助赞助", "平等照拂"],
    reversedKeywords: ["附加条款", "滥用施舍", "债务失衡", "自以为是"],
    element: "earth", astrology: "月亮在金牛座",
    meaning: "身披华美天平大衣的善人，一手拿天平，一手温柔分发硬币给两个赤诚的乞丐。代表良性、自愿的循环交流，以及资源匹配时的安全和慷慨恩典。"
  },
  {
    id: 70, name: "星币七", englishName: "Seven of Pentacles", type: "minor", suit: "pentacles", value: 7,
    uprightKeywords: ["驻足审视", "中期规划", "耐心守候", "长效抉择"],
    reversedKeywords: ["焦躁抗拒", "急收烂摊", "前功尽弃", "投资失败"],
    element: "earth", astrology: "土星在金牛座",
    meaning: "农夫拄着锄头，默然审阅已经开花结出七枚星币的藤蔓，内心在掂量何时收获、是否转型。代表一个项目正值中规中矩的过渡审查期。"
  },
  {
    id: 71, name: "星币八", englishName: "Eight of Pentacles", type: "minor", suit: "pentacles", value: 8,
    uprightKeywords: ["匠心执念", "重复深耕", "专业专注", "稳定产出"],
    reversedKeywords: ["机械空转", "志大才疏", "粗糙滥造", "走捷径败北"],
    element: "earth", astrology: "太阳在处女座",
    meaning: "作坊里青年一下一下不知疲倦般雕琢星币，已经挂满了八枚。代表沉浸式深耕的完美自律。没有任何捷径，纯粹靠精工细作铸造个人护城河。"
  },
  {
    id: 72, name: "星币九", englishName: "Nine of Pentacles", type: "minor", suit: "pentacles", value: 9,
    uprightKeywords: ["财务自由", "独立尊荣", "自给自足", "静美后院"],
    reversedKeywords: ["金丝囚鸟", "虚浮炫富", "寂寞困顿", "缺乏自主"],
    element: "earth", astrology: "金星在处女座",
    meaning: "葡萄累累的庄园里，高贵女子身披华裳，手上站立着温驯的猎鹰。代表历经千辛万苦后，终于获得精神与财富的双重宁静孤芳尊享。"
  },
  {
    id: 73, name: "星币十", englishName: "Ten of Pentacles", type: "minor", suit: "pentacles", value: 10,
    uprightKeywords: ["世家传承", "基业稳健", "家族庇护", "长治久安"],
    reversedKeywords: ["遗产纠纷", "感情冰冷", "传统重压", "财务损失"],
    element: "earth", astrology: "水星在处女座",
    meaning: "古老拱门下，老人金袍满身，儿女、宠物狗在繁荣祥和中生活。十个星币构成了密不可分的生命之树图案。象征世俗与家族层面的最极安稳繁华。"
  },
  {
    id: 74, name: "星币侍从", englishName: "Page of Pentacles", type: "minor", suit: "pentacles", value: 11,
    uprightKeywords: ["务实踏实", "金钱大门", "学习新本领", "脚踏实地"],
    reversedKeywords: ["眼高手低", "浪费挥霍", "游手好闲", "见识浅薄"],
    element: "earth", astrology: "土象星座侍从",
    meaning: "在草原上双手轻轻托举一枚金灿灿星币的质朴少年。代表着开始专注学习一门真正的学问、开始踏踏实实建立实干技能的最初阶段。"
  },
  {
    id: 75, name: "星币骑士", englishName: "Knight of Pentacles", type: "minor", suit: "pentacles", value: 12,
    uprightKeywords: ["老牛拉车", "铁血自律", "沉稳忠诚", "分寸十足"],
    reversedKeywords: ["停滞不前", "刻板固执", "毫无活力", "精打细算"],
    element: "earth", astrology: "土象星座骑士",
    meaning: "身骑重装黑骏马一动不动审阅麦田，身上佩戴绿枝。是78张牌里速度最慢但绝对最稳、最有执行长尾力的实干守护天使。"
  },
  {
    id: 76, name: "星币女王", englishName: "Queen of Pentacles", type: "minor", suit: "pentacles", value: 13,
    uprightKeywords: ["大地温床", "繁茂滋养", "高明理财", "温暖贤内助"],
    reversedKeywords: ["过度自保", "物质病态", "掌控一切", "目光短浅"],
    element: "earth", astrology: "土象星座女王",
    meaning: "身处玫瑰园深外，腿上安抚着沉实的星币，脚下奔过一只野兔。代表具有极大包容心、能给他人安稳后背，并极其懂得在物质生活里寻找情趣的女王。"
  },
  {
    id: 77, name: "星币国王", englishName: "King of Pentacles", type: "minor", suit: "pentacles", value: 14,
    uprightKeywords: ["商业巨头", "坚如磐石", "极高造诣", "丰衣足食"],
    reversedKeywords: ["市侩贪婪", "控制无度", "唯利是图", "思想古板"],
    element: "earth", astrology: "土象星座国王",
    meaning: "身穿金雕袍服，端生于镶嵌公牛首的城堡宝座。代表在现实领域具有无可撼动的资源掌控、冷静高明的商业判断与极安详的领袖格调。"
  }
];

// Combine helper functions for random deck selector (78 cards total)
export function getRandomCard(excludeIds: number[] = []): { card: TarotCard, orientation: 'upright' | 'reversed' } {
  const pool = TAROT_CARDS.filter(c => !excludeIds.includes(c.id));
  const card = pool[Math.floor(Math.random() * pool.length)];
  const orientation: 'upright' | 'reversed' = Math.random() > 0.3 ? 'upright' : 'reversed'; // 70% upright, 30% reversed
  return { card, orientation };
}

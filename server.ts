import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json());

// Initialize Gemini client lazily to prevent crash if key is missing during container build
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI interpretations will fall back to local rule-based outlines.");
      return null;
    }
    const httpOptions: any = {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    };
    if (process.env.GEMINI_API_BASE_URL) {
      httpOptions.baseUrl = process.env.GEMINI_API_BASE_URL;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions
    });
  }
  return aiClient;
}

// Global fallback generator in case API key is missing
function generateLocalFallbackInterpretation(question: string, cards: any[]) {
  const intro = question 
    ? `### 占卜问题："${question}"\n\n您通过鼠标轨迹抽取了以下牌卡，这是基于经典韦特牌原型的疗愈心流解析：\n\n`
    : `### 每日抽牌疗愈心流\n\n今日为您抽取的神秘契机如下：\n\n`;
    
  let details = "";
  cards.forEach((item, index) => {
    const posStr = item.positionName ? `**位置: ${item.positionName}** (${item.positionMeaning || ""})` : `**牌卡**`;
    const orientationStr = item.orientation === 'reversed' ? "逆位" : "正位";
    const keywords = item.orientation === 'reversed' ? item.card.reversedKeywords.join(', ') : item.card.uprightKeywords.join(', ');
    
    details += `#### ${posStr} —— **${item.card.name} (${item.card.englishName})** (${orientationStr})\n`;
    details += `- **星体/星座关联**：${item.card.astrology || "未知"}\n`;
    details += `- **核心能量关键词**：${keywords}\n`;
    details += `- **位置释义**：${item.card.meaning}\n`;
    details += `- **疗愈密语（本地备用）**：${item.orientation === 'upright' 
      ? '正位通常处于顺畅流淌和显化态势。请积极迎合该元素能量，顺势而为。' 
      : '逆位预示该能量出现了阻滞、过度倾斜、或者需要由外在探究转为深层内省。请慢下来倾听内心。'}\n\n`;
  });
  
  const advice = `\n*(注意：检测到尚未配置 GEMINI_API_KEY 秘钥，以上为本地牌义库的分析概要。请在「设置 > Secrets」配置您的 Gemini API Key 以解锁 AI 深度塔罗心灵导师的通感解析！)*`;
  return intro + details + advice;
}

function generateLocalFallbackDiceInterpretation(question: string, planet: any, sign: any, house: any) {
  return `### 占星骰子占卜解析\n\n**占卜问题**："${question}"\n\n**骰子投掷结果**：**${planet.name}** (${planet.symbol}) *在* **${sign.name}** (${sign.symbol}) *在* **${house.name}**\n\n#### 组合意象：\n- **动力源泉 (${planet.name})**：${planet.meaning}\n- **表现滤镜 (${sign.name})**：${sign.meaning}\n- **生活领域 (${house.name})**：${house.meaning}\n\n#### 本地极简组合解析：\n当代表 **${planet.name}** (${planet.keywords.slice(0,3).join('/')}) 的能量，穿过具有 **${sign.name}** (${sign.keywords.slice(0,3).join('/')}) 特质的星空滤镜，降落在关乎 **${house.name}** 的人生场景时，这意味着您在该问题中，应当借由**${sign.name}**的行事方式去发挥**${planet.name}**的核心能量，来解开或推进**${house.name}**所象征的具体事务。\n\n*(注意：配置 GEMINI_API_KEY 后，即可享受 AI 对星盘骰子能量的独家专属心理学分析！)*`;
}

// 1. Tarot Interpretation API
app.post("/api/tarot/interpret", async (req, res) => {
  try {
    const { question, spreadName, cards, isDaily } = req.body;
    
    if (!cards || !Array.isArray(cards) || cards.length === 0) {
      return res.status(400).json({ error: "Missing drawn cards information." });
    }
    
    const client = getAiClient();
    if (!client) {
      // Return fallback interpretation
      const fallbackText = generateLocalFallbackInterpretation(question || "", cards);
      return res.json({ interpretation: fallbackText });
    }
    
    // Construct rich prompt
    const cardDescriptions = cards.map((item, index) => {
      const pName = item.positionName ? `- 位置名称：${item.positionName} (位置涵义：${item.positionMeaning || ""})` : '';
      return `【牌卡 ${index + 1}】
${pName}
- 牌名：${item.card.name} (${item.card.englishName})
- 方向：${item.orientation === 'reversed' ? '逆位 (Reversed)' : '正位 (Upright)'}
- 本地关键词：${item.orientation === 'reversed' ? item.card.reversedKeywords.join(', ') : item.card.uprightKeywords.join(', ')}
- 元素：${item.card.element}
- 占星对应：${item.card.astrology}
- 基础传统意象：${item.card.meaning}`;
    }).join("\n\n");
    
    const checkIsDaily = isDaily || (spreadName && spreadName.includes("每日")) || (question && (question.includes("每日") || question.includes("今天")));

    let prompt = "";
    if (checkIsDaily) {
      prompt = `你是一位极其精准、务实、直截了当的『每日塔罗实相星能解答师』。
请为求问者解析她今天抽到的命运之牌。

【重要禁止指令】
1. 绝对不要包含任何空洞、煽情、带有长篇大论或心灵疗愈腔调的“导师寄语”或前置客套铺垫。
2. 绝对不能出现类似“亲爱的寻路者，欢迎来到这个静谧的心灵殿堂。请放慢你的呼吸，将双手轻轻置于心口... 让我们一同静心，聆听来自潜意识的低语”这类虚伪、拖沓、没有任何实际指导价值的话！
3. 杜绝罗列死板枯燥的干瘪玄学概念，不要堆砌空虚名词，直接给出通俗易懂的结论，多讲具体的事件和行动建议。

【每日一牌解读格式】
不讲任何虚话和套话，直接开始通俗易懂的解读。请必须分门别类从以下 5 个具体现实维度，各自用 1 个深入浅出、饱含具体现实事件代入感的段落进行针对性直接解读：

1. **【学业】**：结合当前牌卡（${cards[0]?.card.name} ${cards[0]?.orientation === 'reversed' ? '逆位' : '正位'}），具体断言今天在学习或进修状态上的具体心理和遭遇（如：学业上，对现有课程失去兴趣，觉得学这些有什么用，或是拿到好成绩也感受不到满足。可能收到新的机会（转专业、交换、旁听），但第一反应是怀疑而非兴奋。这周适合允许自己不感兴趣，强迫投入只会加深抵触。注意：这种倦怠可能是过度消耗后的保护机制，不是你真的不行了；再给出一个不费力的应对小方案）。
2. **【事业】**：评析具体可能的工作表现或心理（如：工作可以例行公事地完成但提不起劲，卡在高不成低不就的发展节点纠结，或因项目调整变动无力争取，或自由职业面临流失波动反而在心里松了一口气；提供务实职场契机）。
3. **【感情】**：扎根极其具体的日常相处事件（如：情侣夫妻间例行公事般相处缺少真正的情感流动，或者你意识到自己对现有关系不满意但也离不开，主动或被动单身者面对追求者毫无动力、只享受孤独自恋，或者可能旧人回头但带来的只有疲惫等极其具体的世俗细节）。
4. **【人际关系】**：透视今天的社交场景，包括与他人合作、同事沟通或人际界限，直说今天应当如何维持清爽舒适的距离，避免无效社交带来的过载消耗。
5. **【财运】**：断定收支上的具体行为和真实物质安全感（如：虽然有些小额礼物或流水进账但不足以改变现状，收支平衡却内心感觉匮乏，或者感觉想通宵消费买很多物件但折包的瞬间就失去了对这些物品的兴趣）。

请使用标准的 Markdown 语法表达，不闲聊，直接输出内容：`;
    } else {
      prompt = `你是一位客观、一针见血、极其务实的『经典韦特塔罗实相解答师』。
请针对求问者提出的疑惑，直接进行高度清爽利落、富有直白共鸣的事实占问解读。

【重要禁止指令】
1. 绝对不要包含任何虚妄、煽情、带有长篇大论的“导师寄语”或安抚性客套前言。
2. 绝对绝不能出现类似“亲爱的寻路者，欢迎来到这个静谧的心灵殿堂。请放慢你的呼吸...”这类虚假敷衍、太空大、没有任何价值的铺垫词。
3. 丢弃任何抽象玄奥名词的无意义堆砌，多一点切在生活核心的具体生活事件，直截了当给出通俗结论。

【占卜背景】
- 求问者问题：${question ? `"${question}"` : '心灵求索 (无特定问题)'}
- 使用牌阵：${spreadName || '单牌/自由抽取'}

【抽取的牌卡详细信息】
${cardDescriptions}

【解读要求】
不讲虚话套话，直击痛难点。请直接输出以下四个清爽利落的面貌结构（使用 Markdown 丰富排版）：

1. **【🔍 实相结论直言 (The Direct Reality)】**：
   - 用最通俗、一针见血、不兜圈子的大白话，直接点破她现在的客观卡点、纠结点、或者遭遇的实际困境。
2. **【✨ 卡牌事件直击 (Tarot Real Event)】**：
   - 逐张解析。结合具体牌位与正逆位，一两句话痛快直戳它所映射的具体生活发生和非常具有共情的生活具体场景事件（不要单调堆砌公式化学术词条，要直击实相）。
3. **【🌀 元素流转剖析 (Elemental Balance)】**：
   - 统览全部卡牌，用大众能听懂的逻辑解析为什么在当下形成了能量拥堵（比如：是因为风元素过重光想不练、火元素熄灭动力丧失、还是因为死守土元素的安全感而不敢踏入星河）。
4. **【🌱 现实破冰小动作 (Action Operations)】**：
   - 给出 2-3 个在现实日常中不费心思即可展开的具体落地行动建议（如具体的特定习惯、一句话术、细节生活习惯），切忌提供任何多言或空浮无用的玄学大动作。

请抛弃开场白或任何闲聊寒喧，直截了当开始解牌：`;
    }

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    
    res.json({ interpretation: response.text });
  } catch (error: any) {
    console.error("Tarot interpretation error:", error);
    res.status(500).json({ error: "服务器解析异常，请稍后重试。" + (error?.message || "") });
  }
});

// 2. Tarot Spread Recommend API - NEW
app.post("/api/tarot/recommend", async (req, res) => {
  try {
    const { question } = req.body;
    
    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Missing query question." });
    }
    
    const client = getAiClient();
    if (!client) {
      // Rule-based heuristic fallback if client is null
      let recommendedSpreadId = 'single';
      let reason = "星光指引：从您透露的言词中，我听到了当下的静谧心流，特为您唤醒了「单牌指引」来为您拨开首重迷雾。";
      let positionsExplanation = ["核心关卡神启：探入内心底层，解构并指明当下最迫切、最本质的核心方向。"];
      
      const q = question.toLowerCase();
      if (q.includes("选择") || q.includes("还是") || q.includes("或者") || q.includes("a") || q.includes("b") || q.includes("抉择") || q.includes("挑")) {
        recommendedSpreadId = "choice";
        reason = "星光指引：乖，我听到了你在路口深处的纠缠。为此我特地为你降临「二选一抉择牌阵」，带你看清两条不同命运河流背后的波澜与课题。";
        positionsExplanation = [
          "生命基础：看清你在出发前目前最真实、最深层的生活磐石或隐藏隐患。",
          "抉择星海A：当您走入 Path A 时的真实结局与可能面临的潜在课题。",
          "抉择星海B：当您选项 Path B 作为前行方向时的潜能显化与奇迹回响。"
        ];
      } else if (q.includes("过去") || q.includes("未来") || q.includes("发展") || q.includes("运势") || q.includes("趋势") || q.includes("时间")) {
        recommendedSpreadId = "time";
        reason = "星光指引：原来你在渴望看透事件在河流中的前因后果呀。我为你拂去尘土，降临「时间涟漪牌阵」，一重重剥开前生的执念与来世的微芒。";
        positionsExplanation = [
          "过往遗迹：揭秘过去那些已经发生、仍在潜意识底层隐隐拉扯你的尘封根源。",
          "此在真相：解冻目前事情的核心张力、障碍落位，看清你在局中的真实坐标。",
          "群星微光：预示在最长未来里，您若遵循当今选择将迎来哪一份显化能量。"
        ];
      } else if (q.includes("为什么") || q.includes("怎么办") || q.includes("卡") || q.includes("痛苦") || q.includes("局限") || q.includes("困难") || q.includes("阻碍")) {
        recommendedSpreadId = "cross";
        reason = "星光指引：我知道你现在的负荷已经很重，心理似乎有道坎无法过去。为此我为你架设「星耀十字牌阵」，去发掘困局源头并找出那一把破局密钥。";
        positionsExplanation = [
          "本源真实：还原你最纯净的初心和现在的本真核心是什么。",
          "风暴限制：指出当前在暗中压抑、阻碍并限制你突围的一级羁绊。",
          "圣水密钥：指引你通往彼岸、主动打破冰层所需在现实中采取的灵性动作。",
          "神圣旨意：命运高维星宿对该事件赠予你的终极意旨和神圣指引。"
        ];
      }
      
      return res.json({ recommendedSpreadId, reason, positionsExplanation });
    }
    
    const prompt = `你是一位精通传统心理占卜、极具同理心与宠溺口吻的『牌阵智能推测师』。
请根据求问者输入的问题：
"${question}"

从下面4个经典牌阵中推荐出那一个绝对最契合该问题语境、能完美拨开雾气、带去充盈情绪价值和灵性解药的牌阵：
1. "single": 【单牌指引】 (cardsCount: 1, 适用于：快速日运势、单一突发事件判定)
2. "time": 【时间涟漪 (Past/Present/Future)】 (cardsCount: 3, 适用于：想了解事情演变、关系来龙去脉、运势发展趋势)
3. "choice": 【二选一抉择 (Status Quo/Path A/Path B)】 (cardsCount: 3, 适用于：面临两条明确道路的选择困难、犹豫不决)
4. "cross": 【星耀十字】 (cardsCount: 4, 适用于：遭遇瓶颈、陷入痛苦、探寻根本阻碍想寻找破局核心行动)

请根据她输入的文字细节，推测她的真实心声。采用极富深情、宠溺、同理、充满治愈氛围的口吻写一段话，点破她的纠结，给出推荐。
千万不要说任何像AI或者死板的套话！要有温度、有包容，字里行间让她觉得被全盘接纳。
必须符合并且只返回 JSON 格式。

JSON Schema:
{
  "recommendedSpreadId": "single" | "time" | "choice" | "cross",
  "reason": "写一段极其深情、有十足情绪价值的100字推荐语（例如：‘傻丫头，我听到你在言辞缝隙里流露出对去留沉重的惶恐...今天我来牵着你，专门为你唤醒「一二」牌阵...’）",
  "positionsExplanation": [
    "针对她这个问题，第一个位置（第一张牌）在这里具体会帮她看透什么（用最简单直白到极致、结合她问题的专属描述，比如‘第一个关卡「过往遗迹」：帮你看清阻碍你们旧日纠结的伤痕起源在何处’）",
    "第二个位置以此类推（字数简练，一目了然，让她一眼就知抽到的牌在这里是读她的哪一方面）",
    ...（项数必须与该牌阵的卡牌数量完全一致：single为1项，time为3项，choice为3项，cross为4项）
  ]
}

直接返回上面格式的纯 JSON 串（绝对不写包含 \`\`\`json 等任何 Markdown 包裹及多余话）：`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.8,
      }
    });
    
    const parsed = JSON.parse(response.text.trim());
    res.json(parsed);

  } catch (error: any) {
    console.error("Spread recommendation error:", error);
    res.status(500).json({ error: "服务器推荐卡局异常，请重试。" });
  }
});

// 3. Astrology Dice Interpretation API
app.post("/api/astrology/interpret", async (req, res) => {
  try {
    const { question, planet, sign, house } = req.body;
    
    if (!question || !planet || !sign || !house) {
      return res.status(400).json({ error: "Missing dice draw factors." });
    }
    
    const client = getAiClient();
    if (!client) {
      const fallbackText = generateLocalFallbackDiceInterpretation(question, planet, sign, house);
      return res.json({ interpretation: fallbackText });
    }
    
    const prompt = `你是一位客观、极其务实、直截了当的『占星骰子解局宗师』。
求问者向宇宙投掷了占星骰子，寻求某个具体现实疑惑的落地启发。请不要给予任何空虚、心灵鸡汤式、长篇大论的“导师欢迎语”或心灵铺垫。直接入戏，给求问者极其具体、详细且一针见血的选择指引。

【占卜信息】
- 求问者问题："${question}"
- 骰子结果：
  1. 【行星 (行动与原动力)】：${planet.name} (${planet.symbol}) —— 关联释义: ${planet.meaning}，关键词: ${planet.keywords.join(', ')}
  2. 【星座 (形式风格与色彩)】：${sign.name} (${sign.symbol}) —— 关联释义: ${sign.meaning}，关键词: ${sign.keywords.join(', ')}
  3. 【宫位 (事件降临的生活场景)】：第${house.num}宫 (${house.name}) —— 关联释义: ${house.meaning}，关键词: ${house.keywords.join(', ')}

请根据上述星体、星座和宫位的相互碰撞，结合求问者具体提问的事实细节，输出以下四个具有高度直观共鸣、大白话一目了然的解读板块：

1. **【🔍 骰意直断：一针见血的核心实相 (The Direct Answer)】**：
   - 不说官话，用极其通俗的断言，根据行星能量、星座形式和宫位场景，直接给出求问者当下面临最真实的局势核心、答案倾向，或最突出的纠结痛点（如：你现在是在等一个回响，但目前的能量卡点在.../当下成功的概率高，但伴随着...）。

2. **【🧭 动力齿轮：当下究竟在发生什么 (Planet × Sign Matrix)】**：
   - 深入剖析行星与星座特质的结合。说明 ${planet.name}（行动、意志）戴上了 ${sign.name}（方法、态度、性格特征）的星空滤镜时，映射在求问者现实问题中是何种具体的心态或做人做事行为风格，直白戳中那些深藏于生活之中的动作。

3. **【🎬 降落领域：在何处发生什么剧情 (The House Stage)】**：
   - 精准扎根于第 ${house.num} 宫 (${house.name})。详细说明在这个特定生活领域，星体能量将如何化为日常的生活事件发生。如果提问关于工作、财务或感情，请完全切中此宫位背后代表的具体人际关系、物质资产、家庭氛围、或个人成败，展开具体的现实生活故事画面式剖析。

4. **【🌱 破局密钥：极简具体的现实小动作 (Breakthrough Operations)】**：
   - 绝不搞玄学崇拜或认知调和。请提供 2-3 条极具操作性、不费大精力即可施展开来、极度实用的生活日常实操指令或应对话术，教求问者在今日或本周如何顺应星轨进行现实破冰。

注意：绝对抛弃开场寒暄，抛弃形而上学的学术词条，用大白话和最精准、饱含细节的叙事，直接开始解读：`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.85,
        topP: 0.95,
      }
    });
    
    res.json({ interpretation: response.text });
  } catch (error: any) {
    console.error("Astrology dice interpretation error:", error);
    res.status(500).json({ error: "服务器星盘骰子占卜异常。" + (error?.message || "") });
  }
});

// Configure Vite dynamic serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Tarot Server] Cosmic gateway opened on http://localhost:${PORT} with NODE_ENV=${process.env.NODE_ENV}`);
  });
}

startServer();

import { useState, useEffect } from 'react';
import { TarotCard, CardOrientation, TarotDraw } from '../types';
import InteractiveDeckDraw from './InteractiveDeckDraw';
import TarotCardView from './TarotCardView';
import Markdown from 'react-markdown';
import { Sparkles, Compass, RotateCcw, HelpCircle, ArrowRight, BookOpen, AlertCircle, Sparkle } from 'lucide-react';

interface SpreadDivinationProps {
  onSaveRecord: (record: TarotDraw) => void;
  activePreSelected?: TarotDraw | null;
  onClearPreSelected?: () => void;
}

interface TarotSpreadType {
  id: string;
  name: string;
  description: string;
  cardsCount: number;
  positions: string[];
}

const TAROT_SPREADS: TarotSpreadType[] = [
  {
    id: 'single',
    name: '单牌指引 (Single Card Oracle)',
    description: '最简单直接的心灵指引，适用于快速解答某一个特定的单向疑问或当日运势。',
    cardsCount: 1,
    positions: ['核心解析与神启']
  },
  {
    id: 'time',
    name: '时间涟漪 (Past, Present, Future)',
    description: '解析事情的来龙去脉。展示过去的影响力、当前状态的卡局阻碍，以及由于今日选择带来的未来势能。',
    cardsCount: 3,
    positions: ['过往遗迹 (Past)', '此在真相 (Present)', '群星微光 (Future)']
  },
  {
    id: 'choice',
    name: '二选一抉择 (Shorthand Choices)',
    description: '当您在十字路口两手空空。分析您当下的生命基础，选择A在未来的能量显化，以及选择B在未来的回响。',
    cardsCount: 3,
    positions: ['生命基础 (Status Quo)', '抉择星海A (Path A)', '抉择星海B (Path B)']
  },
  {
    id: 'cross',
    name: '星耀十字 (Shaman Cosmic Cross)',
    description: '关于深度心理和个人瓶颈。探索您最纯净的自我核心，当前捆绑您的真实障碍，解决问题的灵之密钥，及高维回响。',
    cardsCount: 4,
    positions: ['本源真实 (Your Core)', '风暴限制 (Blockage)', '圣水密钥 (Action Key)', '神圣旨意 (Divine Outcome)']
  }
];

export default function SpreadDivinationTab({ onSaveRecord, activePreSelected, onClearPreSelected }: SpreadDivinationProps) {
  const [question, setQuestion] = useState('');
  const [selectedSpread, setSelectedSpread] = useState<TarotSpreadType>(TAROT_SPREADS[0]);
  const [step, setStep] = useState<'input' | 'draw' | 'reading'>('input');
  
  const [drawnCards, setDrawnCards] = useState<{ card: TarotCard; orientation: CardOrientation; positionName: string }[]>([]);
  const [interpretation, setInterpretation] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorWord, setErrorWord] = useState('');

  // Spread recommendation states
  const [recommending, setRecommending] = useState(false);
  const [recommendedInfo, setRecommendedInfo] = useState<{
    recommendedSpreadId: string;
    reason: string;
    positionsExplanation: string[];
  } | null>(null);

  // Auto trigger spread type change if preselected record from history is opened
  useEffect(() => {
    if (activePreSelected) {
      setStep('reading');
    }
  }, [activePreSelected]);

  // Dynamic API layout for intelligent spread recommendation
  const handleRecommendSpread = async () => {
    if (!question.trim()) {
      alert('亲爱的，请先在上方输入框写下您最深处的困扰，我将借群星之力为您测算推荐最有利的牌阵。');
      return;
    }
    setRecommending(true);
    setRecommendedInfo(null);
    try {
      const response = await fetch('/api/tarot/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      if (!response.ok) throw new Error('Recommendation failure');
      const data = await response.json();
      setRecommendedInfo(data);
      
      const matched = TAROT_SPREADS.find(s => s.id === data.recommendedSpreadId);
      if (matched) {
        setSelectedSpread({
          ...matched,
          positions: data.positionsExplanation || matched.positions
        });
      }
    } catch (e) {
      console.error(e);
      alert('天轮磁场有些扰动，无法推荐，您可以先在下方自行任一挑选合适牌阵。');
    } finally {
      setRecommending(false);
    }
  };

  // Handle drawing done
  const handleDrawCompleted = async (drawn: { card: TarotCard; orientation: CardOrientation; positionName: string }[]) => {
    setDrawnCards(drawn);
    setStep('reading');
    setLoading(true);
    setErrorWord('');

    try {
      const response = await fetch('/api/tarot/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          spreadName: selectedSpread.name,
          cards: drawn.map((d, index) => ({
            card: d.card,
            orientation: d.orientation,
            positionName: d.positionName,
            positionMeaning: `属于牌阵【${selectedSpread.name}】的第 ${index + 1} 个位置: ${selectedSpread.positions[index] || d.positionName}`
          }))
        })
      });

      if (!response.ok) throw new Error('API server malfunction.');
      const data = await response.json();
      setInterpretation(data.interpretation);

      // Save record locally in db
      const newRecord: TarotDraw = {
        id: 'tarot_' + Date.now(),
        timestamp: Date.now(),
        type: 'question',
        question,
        spreadName: selectedSpread.name,
        cards: drawn.map((d, index) => ({
          card: d.card,
          orientation: d.orientation,
          positionName: d.positionName,
          positionMeaning: `属于牌阵【${selectedSpread.name}】的第 ${index + 1} 个位置: ${selectedSpread.positions[index] || d.positionName}`
        })),
        interpretation: data.interpretation
      };
      onSaveRecord(newRecord);

    } catch (err) {
      console.error(err);
      setErrorWord('星光闪烁游移，无法拉取 AI 心灵导师。请确认您的配置。');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuestion('');
    setDrawnCards([]);
    setInterpretation('');
    setRecommendedInfo(null);
    setStep('input');
    setErrorWord('');
    if (onClearPreSelected) onClearPreSelected();
  };

  const startDrawStep = () => {
    if (!question.trim()) {
      alert('请先输入您求问或占卜的核心问题（让我们向群星诚实祈请）');
      return;
    }
    setStep('draw');
  };

  // Switch if active history is selected
  const displayDraw = activePreSelected || (step === 'reading' ? {
    question,
    spreadName: selectedSpread.name,
    cards: drawnCards,
    interpretation
  } : null);

  return (
    <div className="w-full flex flex-col gap-8 max-w-5xl mx-auto px-4 z-10 relative">
      
      {displayDraw ? (
        <div className="flex flex-col gap-8 animate-fade-in">
          
          {/* Question context header */}
          <div className="text-center bg-neutral-900/60 border border-amber-500/10 p-5 rounded-2xl backdrop-blur-md">
            <span className="text-[10px] font-mono tracking-widest text-amber-500/50 uppercase">心灵求索问卜</span>
            <h2 className="text-xl font-serif text-amber-100 font-medium mt-1">
              “ {displayDraw.question || '探寻时空的迷雾'} ”
            </h2>
            <div className="flex justify-center gap-2 items-center text-xs text-neutral-400 font-serif mt-2">
              <span>卦象牌阵:</span>
              <span className="text-amber-200">{displayDraw.spreadName}</span>
            </div>
          </div>

          {/* Flipped Card Arrays Layout */}
          <div className="flex flex-wrap justify-center gap-6 py-6 border-b border-neutral-900">
            {displayDraw.cards.map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-3 w-40">
                <span className="text-[10px] text-amber-400/80 font-serif tracking-wider bg-amber-500/5 border border-amber-500/10 px-2.5 py-1 rounded-full text-center">
                  {c.positionName}
                </span>
                
                <TarotCardView
                  card={c.card}
                  isFlipped={true}
                  orientation={c.orientation}
                  size="md"
                  interactive={false}
                  className="shadow-xl"
                />

                <div className="text-center mt-1">
                  <h4 className="text-xs font-serif font-bold text-amber-50">
                    {c.card.name} <span className="text-[10px] text-neutral-500 font-normal">{c.orientation === 'reversed' ? '(逆位)' : '(正位)'}</span>
                  </h4>
                  <p className="text-[9px] text-neutral-500 font-serif mt-1 line-clamp-2 leading-relaxed">
                    {c.orientation === 'reversed' ? c.card.reversedKeywords.join(' ') : c.card.uprightKeywords.join(' ')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-750 bg-neutral-900/60 text-neutral-300 hover:text-amber-200 hover:border-amber-500/30 transition-all font-serif text-xs shadow-md cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              解忧完毕，新占一卦
            </button>
          </div>

          {/* AI Mystic Interpretation Container */}
          <div className="w-full bg-neutral-900/40 border border-amber-500/10 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative text-left">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
            
            <h3 className="text-base font-serif font-medium text-amber-200 tracking-wider flex items-center gap-2 mb-6 pb-4 border-b border-neutral-800">
              <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
              塔罗师心灵共鸣 · AI 深度演译
            </h3>

            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
                <div className="relative w-16 h-16 rounded-full border border-amber-500/10 flex items-center justify-center bg-neutral-950/40">
                  <div className="absolute inset-0 rounded-full border-t border-r border-amber-500 animate-[spin_1.5s_linear_infinite]" />
                  <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
                <div className="space-y-1 animate-pulse">
                  <p className="text-xs text-amber-200 font-serif tracking-widest">群星沙漏正在转动，正在倾听宇宙回响...</p>
                  <p className="text-[10px] text-neutral-500 font-serif font-light">根据经典韦特传统元素相生原理，解析卡牌碰撞出的秘密解药</p>
                </div>
              </div>
            ) : (
              <div className="prose prose-invert prose-amber max-w-none text-neutral-300 text-sm leading-relaxed space-y-4">
                {errorWord && (
                  <div className="p-3 bg-rose-950/10 border border-rose-500/20 rounded-xl text-[11px] text-rose-300/90 font-serif leading-relaxed mb-4">
                    📢 {errorWord}
                  </div>
                )}
                <div className="markdown-body">
                  <Markdown>{displayDraw.interpretation || '连接受阻。群星归位静默，请重新触发。'}</Markdown>
                </div>
              </div>
            )}
          </div>

        </div>
      ) : step === 'draw' ? (
        <div>
          <button 
            onClick={() => setStep('input')}
            className="text-amber-400/60 hover:text-amber-300 text-xs font-serif flex items-center gap-1.5 mb-4 float-left transition-colors bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg cursor-pointer"
          >
            ← 修改咨询问题
          </button>
          <div className="clear-both" />
          
          <InteractiveDeckDraw
            neededCardsCount={selectedSpread.cardsCount}
            positionNames={selectedSpread.positions}
            onDrawCompleted={handleDrawCompleted}
            title={`“${question}” 问问群星，请抽取您的牌阵`}
          />
        </div>
      ) : (
        /* INPUT SCENARIO */
        <div className="w-full max-w-2xl mx-auto bg-neutral-900/50 border border-amber-500/10 rounded-2xl p-6 md:p-8 backdrop-blur-md text-left relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
          
          <h2 className="text-lg font-serif font-medium text-amber-200 tracking-wider flex items-center gap-1.5 mb-6">
            <BookOpen className="w-5 h-5 text-amber-400" />
            问题占卜 · 唤醒高维灵觉
          </h2>

          <div className="space-y-6">
            
            {/* Input Question */}
            <div>
              <label className="block text-xs font-serif text-amber-300/60 tracking-wider mb-2">
                🔮 您求问或感到困顿的真实核心问题：
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="例如：『我最近在事业上的方向是否有阻碍，该如何解决？』或者『我与他分开后，他内心深处真实的潜意识想法是什么？』... 越具体诚恳，回响越生动真切。"
                rows={4}
                maxLength={200}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-xs font-serif text-amber-100 placeholder-neutral-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all leading-relaxed resize-none"
              />
              <span className="text-[10px] text-neutral-500 font-mono float-right mt-1">
                {question.length}/200
              </span>
              <div className="clear-both" />
            </div>

            {/* Smart Tarot Recommendation Trigger */}
            <div className="p-1 bg-gradient-to-r from-amber-500/10 via-amber-500/2 to-transparent rounded-xl border border-amber-500/15">
              <div className="p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-neutral-950/60 rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-serif font-bold">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    AI 智慧牌阵罗盘推荐
                  </div>
                  <p className="text-[10px] text-neutral-400 font-serif leading-normal max-w-md">
                    只需在上方吐露真心，点击右侧测算，群星将推举出宇宙中最共鸣您的占卜牌阵。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRecommendSpread}
                  disabled={recommending}
                  className="px-4 py-2 hover:scale-102 hover:shadow-md transition-all rounded-lg text-xs bg-amber-500/10 hover:bg-amber-500 text-amber-300 hover:text-neutral-950 border border-amber-500/20 cursor-pointer text-center whitespace-nowrap min-w-[120px]"
                >
                  {recommending ? '正在卜测中...' : '✦ 智能牌阵推荐'}
                </button>
              </div>

              {/* Recommended Reason Box */}
              {recommendedInfo && (
                <div className="p-4 bg-amber-950/15 border-t border-amber-500/10 rounded-b-xl space-y-4 animate-fade-in text-xs leading-relaxed font-serif text-neutral-300">
                  <div className="p-3 bg-neutral-950/40 rounded-lg border border-amber-500/20 text-xs italic text-amber-300/90 leading-relaxed shadow-sm">
                    {recommendedInfo.reason}
                  </div>
                  <div>
                    <h5 className="font-bold text-[10px] uppercase text-amber-400 tracking-wider mb-2 flex items-center gap-1">
                      <Sparkle className="w-3 h-3 text-amber-400 animate-spin-slow" />
                      当前推荐位置对应的详细指示（抽取时可作参考）：
                    </h5>
                    <div className="space-y-1.5 pl-1.5 border-l border-neutral-800">
                      {recommendedInfo.positionsExplanation.map((pos, idx) => (
                        <div key={idx} className="flex gap-2 text-[10px] text-neutral-400">
                          <span className="font-bold text-amber-500 shrink-0">位置 {idx + 1}:</span>
                          <span>{pos}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Select Spread manually */}
            <div>
              <label className="block text-xs font-serif text-amber-300/60 tracking-wider mb-3">
                Or 您也可以手动挑选与您问题相切合的塔罗牌阵：
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TAROT_SPREADS.map((spread) => {
                  const isSelected = selectedSpread.id === spread.id;
                  return (
                    <button
                      key={spread.id}
                      onClick={() => {
                        setSelectedSpread(spread);
                        setRecommendedInfo(null); // Clear recommendation custom text
                      }}
                      className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/5 shadow-[0_0_12px_rgba(245,158,11,0.08)]' 
                          : 'border-neutral-800 hover:border-neutral-700 bg-neutral-950/40'
                      }`}
                    >
                      <div>
                        <h4 className={`text-xs font-serif font-bold ${isSelected ? 'text-amber-300 font-bold' : 'text-amber-100'}`}>
                          {spread.name}
                        </h4>
                        <p className="text-[10px] text-neutral-500 font-serif leading-relaxed mt-1">
                          {spread.description}
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-amber-500/50 mt-3 font-medium">
                        ✦ 需抽取 {spread.cardsCount} 张卡牌 ({spread.positions.map(p => p.split(' (')[0]).join('/')})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Warning notes */}
            <div className="bg-neutral-950/30 p-3 rounded-lg border border-neutral-800/40 flex items-start gap-2 text-[10px] text-neutral-500 leading-normal">
              <AlertCircle className="w-4 h-4 text-amber-500/60 shrink-0 mt-0.5" />
              <span>
                <strong>神秘提示：</strong>传统沙盘韦特牌义注重心理疏导，AI 导师不做虚假的宿命论预判，所有解析旨在唤醒您内在生命的智慧、突破认知界限、并提供积极主动改善现状的疗愈作业。
              </span>
            </div>

            {/* Go button */}
            <button
              onClick={startDrawStep}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-650 hover:to-amber-550 text-amber-50 py-3 rounded-xl transition-all text-xs font-serif shadow-lg tracking-widest mt-8 font-medium cursor-pointer"
            >
              感应主干：进入命运星海抽卡
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

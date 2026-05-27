import { useState } from 'react';
import { TarotCard, CardOrientation, TarotDraw } from '../types';
import InteractiveDeckDraw from './InteractiveDeckDraw';
import TarotCardView from './TarotCardView';
import Markdown from 'react-markdown';
import { Sparkles, Share2, Compass, RotateCcw, HelpCircle } from 'lucide-react';

interface DailyDrawProps {
  onSaveRecord: (record: TarotDraw) => void;
  activePreSelected?: TarotDraw | null;
  onClearPreSelected?: () => void;
}

export default function DailyDrawTab({ onSaveRecord, activePreSelected, onClearPreSelected }: DailyDrawProps) {
  const [drawnCards, setDrawnCards] = useState<{ card: TarotCard; orientation: CardOrientation; positionName: string }[]>([]);
  const [interpretation, setInterpretation] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'draw' | 'reading'>('draw');
  const [errorWord, setErrorWord] = useState('');

  // Handle draw completion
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
          question: '每日疗愈一牌（探寻今日心灵心流指导）',
          spreadName: '每日启示单牌阵',
          isDaily: true,
          cards: drawn.map(d => ({
            card: d.card,
            orientation: d.orientation,
            positionName: d.positionName,
            positionMeaning: '今日核心能量、灵性功课与疗愈密码'
          }))
        })
      });

      if (!response.ok) throw new Error('API server failed to respond.');
      const data = await response.json();
      
      setInterpretation(data.interpretation);

      // Save to parent local history database
      const newRecord: TarotDraw = {
        id: 'tarot_' + Date.now(),
        timestamp: Date.now(),
        type: 'daily',
        spreadName: '每日启示单牌阵',
        cards: drawn.map(d => ({
          card: d.card,
          orientation: d.orientation,
          positionName: d.positionName,
          positionMeaning: '今日核心能量、灵性功课与疗愈密码'
        })),
        interpretation: data.interpretation
      };
      onSaveRecord(newRecord);

    } catch (err: any) {
      console.error(err);
      setErrorWord('未能连接至星野AI心灵导师，正在提供本地离线备用牌解。');
    } finally {
      setLoading(false);
    }
  };

  // Re-draw
  const handleReset = () => {
    setDrawnCards([]);
    setInterpretation('');
    setStep('draw');
    setErrorWord('');
    if (onClearPreSelected) onClearPreSelected();
  };

  // If a pre-selected record from History is passed, load it
  const displayDraw = activePreSelected || (step === 'reading' ? {
    cards: drawnCards,
    interpretation: interpretation,
  } : null);

  return (
    <div className="w-full flex flex-col gap-8 max-w-5xl mx-auto px-4 z-10 relative">
      
      {displayDraw ? (
        <div className="flex flex-col gap-8 animate-fade-in">
          
          {/* Flipped Card Presentation */}
          <div className="flex flex-col items-center gap-6 py-8">
            <h3 className="text-sm font-serif text-amber-300 tracking-widest uppercase flex items-center gap-1">
              <Sparkles className="w-4 h-4 animate-pulse text-amber-400" />
              今日命运之牌 · 尘封开启
            </h3>
            
            <div className="flex justify-center py-4">
              {displayDraw.cards.map((c, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <TarotCardView
                    card={c.card}
                    isFlipped={true}
                    orientation={c.orientation}
                    size="lg"
                    interactive={false}
                    className="shadow-[0_0_40px_rgba(245,158,11,0.15)]"
                  />
                  <div className="text-center mt-3">
                    <span className="text-xs font-serif text-amber-200/90 tracking-wider">
                      {c.positionName} —— 【{c.card.name} · {c.orientation === 'reversed' ? '逆位' : '正位'}】
                    </span>
                    <p className="text-[10px] text-neutral-400 font-serif mt-1 max-w-xs leading-relaxed">
                      {c.orientation === 'reversed' ? c.card.reversedKeywords.join(' • ') : c.card.uprightKeywords.join(' • ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-750 bg-neutral-900/60 text-neutral-300 hover:text-amber-200 hover:border-amber-500/30 transition-all font-serif text-xs shadow-md"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重新求启示
              </button>
            </div>
          </div>

          {/* AI Mystic Interpretation Container */}
          <div className="w-full bg-neutral-900/40 border border-amber-500/10 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative text-left">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
            
            <h3 className="text-base font-serif font-medium text-amber-200 tracking-wider flex items-center gap-2 mb-6 pb-4 border-b border-neutral-800">
              <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
              AI 心灵导师 · 灵性共感解析
            </h3>

            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
                <div className="relative w-16 h-16 rounded-full border border-amber-500/10 flex items-center justify-center bg-neutral-950/40">
                  <div className="absolute inset-0 rounded-full border-t border-r border-amber-500 animate-[spin_1.5s_linear_infinite]" />
                  <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-amber-200 font-serif tracking-widest animate-pulse">正在破译时空回响，编织疗愈密语...</p>
                  <p className="text-[10px] text-neutral-500 font-serif font-light">正在结合 Rider-Waite 传统牌阵奥秘构建专属疗愈气流</p>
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
                  <Markdown>{displayDraw.interpretation || '群星无语，解析遗失。请再次尝试。'}</Markdown>
                </div>
              </div>
            )}
          </div>

        </div>
      ) : (
        <InteractiveDeckDraw
          neededCardsCount={1}
          positionNames={["今日启迪 (Today's Oracle)"]}
          onDrawCompleted={handleDrawCompleted}
          title="感应今日星辰能量，滑动鼠标在牌卡中选择一叶契机"
        />
      )}

    </div>
  );
}

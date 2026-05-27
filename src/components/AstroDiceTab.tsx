import { useState, useRef } from 'react';
import { AstroDiceDraw } from '../types';
import { ASTRO_PLANETS, ASTRO_SIGNS, ASTRO_HOUSES, rollAstroDice } from '../data/astrology';
import Markdown from 'react-markdown';
import { Sparkles, Compass, RotateCcw, HelpCircle, Dice5, Calendar } from 'lucide-react';

interface AstroDiceProps {
  onSaveRecord: (record: AstroDiceDraw) => void;
  activePreSelected?: AstroDiceDraw | null;
  onClearPreSelected?: () => void;
}

export default function AstroDiceTab({ onSaveRecord, activePreSelected, onClearPreSelected }: AstroDiceProps) {
  const [question, setQuestion] = useState('');
  const [isRolling, setIsRolling] = useState(false);
  
  // rolled values
  const [rolledPlanet, setRolledPlanet] = useState(ASTRO_PLANETS[0]);
  const [rolledSign, setRolledSign] = useState(ASTRO_SIGNS[0]);
  const [rolledHouse, setRolledHouse] = useState(ASTRO_HOUSES[0]);

  // animation states
  const [spinningPlanet, setSpinningPlanet] = useState(ASTRO_PLANETS[0].symbol);
  const [spinningSign, setSpinningSign] = useState(ASTRO_SIGNS[0].symbol);
  const [spinningHouse, setSpinningHouse] = useState('1宫');

  const [interpretation, setInterpretation] = useState('');
  const [loadingInterpretation, setLoadingInterpretation] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const [errorWord, setErrorWord] = useState('');
  
  const timerRef = useRef<any>(null);

  const startRoll = () => {
    if (!question.trim()) {
      alert('请先输入您想要向占星骰子求问的问题（如：『我目前的财务状况适合投资吗？』）');
      return;
    }

    setIsRolling(true);
    setHasRolled(false);
    setInterpretation('');
    setErrorWord('');
    
    // Interval rolling animation (simulated spin)
    let ticker = 0;
    timerRef.current = setInterval(() => {
      ticker++;
      const pRandom = ASTRO_PLANETS[Math.floor(Math.random() * ASTRO_PLANETS.length)];
      const sRandom = ASTRO_SIGNS[Math.floor(Math.random() * ASTRO_SIGNS.length)];
      const hRandom = ASTRO_HOUSES[Math.floor(Math.random() * ASTRO_HOUSES.length)];

      setSpinningPlanet(pRandom.symbol);
      setSpinningSign(sRandom.symbol);
      setSpinningHouse(`${hRandom.num}宫`);

      // Roll finishes after 1.8 seconds in mystical intervals
      if (ticker >= 18) {
        clearInterval(timerRef.current);
        const { planet, sign, house } = rollAstroDice();
        
        setRolledPlanet(planet);
        setRolledSign(sign);
        setRolledHouse(house);

        setSpinningPlanet(planet.symbol);
        setSpinningSign(sign.symbol);
        setSpinningHouse(`${house.num}宫`);
        
        setIsRolling(false);
        setHasRolled(true);
        triggerAIInterpretation(planet, sign, house);
      }
    }, 100);
  };

  const triggerAIInterpretation = async (planet: any, sign: any, house: any) => {
    setLoadingInterpretation(true);
    try {
      const response = await fetch('/api/astrology/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          planet,
          sign,
          house
        })
      });

      if (!response.ok) throw new Error('Astrology dice interpret server error.');
      const data = await response.json();
      setInterpretation(data.interpretation);

      // Save to parent history database localstorage
      const newRecord: AstroDiceDraw = {
        id: 'dice_' + Date.now(),
        timestamp: Date.now(),
        question,
        planet: planet.name,
        sign: sign.name,
        house: house.num,
        planetSymbol: planet.symbol,
        signSymbol: sign.symbol,
        interpretation: data.interpretation
      };
      onSaveRecord(newRecord);

    } catch (err) {
      console.error(err);
      setErrorWord('未能连接星盘智脑，正在开启本地离线星盘占解。');
    } finally {
      setLoadingInterpretation(false);
    }
  };

  const handleReset = () => {
    setQuestion('');
    setHasRolled(false);
    setInterpretation('');
    setErrorWord('');
    if (onClearPreSelected) onClearPreSelected();
  };

  // Check if predefined history is active
  const activeRecord = activePreSelected;
  const isViewingHistory = !!activeRecord;

  // Values used for visual display
  const finalPlanet = isViewingHistory ? ASTRO_PLANETS.find(p => p.name === activeRecord.planet) || ASTRO_PLANETS[0] : rolledPlanet;
  const finalSign = isViewingHistory ? ASTRO_SIGNS.find(s => s.name === activeRecord.sign) || ASTRO_SIGNS[0] : rolledSign;
  const finalHouse = isViewingHistory ? ASTRO_HOUSES.find(h => h.num === activeRecord.house) || ASTRO_HOUSES[0] : rolledHouse;
  const finalInterpretation = isViewingHistory ? activeRecord.interpretation : interpretation;
  const finalQuestion = isViewingHistory ? activeRecord.question : question;

  return (
    <div className="w-full flex flex-col gap-8 max-w-5xl mx-auto px-4 z-10 relative">
      
      {/* Question context header */}
      <div className="text-center bg-neutral-900/60 border border-amber-500/10 p-5 rounded-2xl backdrop-blur-md">
        <span className="text-[10px] font-mono tracking-widest text-amber-500/50 uppercase">星光占星骰子启示柜</span>
        <h2 className="text-xl font-serif text-amber-100 font-medium mt-1">
          {isViewingHistory ? `“ ${finalQuestion} ”` : '掷骰问星辰，洞察现实脉络'}
        </h2>
        <p className="text-[11px] text-neutral-550 font-serif mt-1.5 leading-relaxed max-w-2xl mx-auto">
          占星骰子（3颗12面骰）是汇集 行星（发生什么力量）× 星座（如何戴上面具行事）× 宫位（降落在哪个生活场景） 的整合天海解码，让前路豁然开朗。
        </p>
      </div>

      {!isViewingHistory && !hasRolled && !isRolling && (
        /* PHASE 1: ENTER QUESTION */
        <div className="w-full max-w-xl mx-auto bg-neutral-900/50 border border-amber-500/15 rounded-2xl p-6 md:p-8 backdrop-blur-md text-left relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
          
          <h3 className="text-sm font-serif font-medium text-amber-200 tracking-wider flex items-center gap-1.5 mb-4">
            <Dice5 className="w-4.5 h-4.5 text-amber-400" />
            向占星骰子吐露您的疑惑：
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：『我与未婚夫最近两周能否缓和紧张关系？』或『本季度的工作项目进展如何？』..."
              maxLength={100}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-xs font-serif text-amber-100 placeholder-neutral-650 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all font-medium"
            />
            <span className="text-[9px] text-neutral-500 font-mono float-right">
              {question.length}/100
            </span>
            <div className="clear-both" />

            <button
              onClick={startRoll}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-650 hover:to-amber-550 text-amber-50 py-3 rounded-xl transition-all text-xs font-serif shadow-lg tracking-widest mt-6 font-bold cursor-pointer"
            >
              <Dice5 className="w-4 h-4 animate-bounce" />
              凝聚气流：摇动水晶盅投骰
            </button>
          </div>
        </div>
      )}

      {/* ROLLING SPIN ANIMATION / DISPLAY STATE */}
      {(isRolling || hasRolled || isViewingHistory) && (
        <div className="flex flex-col gap-8 animate-fade-in">
          
          {/* Crystallized Dice Plate */}
          <div className="flex flex-col items-center py-6">
            <div className="flex gap-4 md:gap-8 justify-center py-6 max-w-md w-full relative">
              
              {/* Star orbit vector line overlay in background */}
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none">
                <svg className="w-60 h-60 animate-[spin_40s_linear_infinite]" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50%" cy="50%" r="45%" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
                  <path d="M 0 120 L 240 120 M 120 0 L 120 240" stroke="currentColor" strokeWidth="0.5" className="text-white" />
                </svg>
              </div>

              {/* Dice 1: Planet */}
              <div className="flex flex-col items-center relative z-10">
                <div className={`w-16 h-16 rounded-xl border flex items-center justify-center text-2xl font-bold bg-neutral-950/80 transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] ${
                  isRolling ? 'border-dashed border-amber-400 rotate-12 scale-95 animate-pulse' : 'border-amber-500/40'
                }`}>
                  <span className="text-amber-300">{isRolling ? spinningPlanet : finalPlanet.symbol}</span>
                </div>
                <span className="text-[10px] font-serif text-neutral-450 mt-2">
                  {isRolling ? '行星力量...' : `行星: ${finalPlanet.name}`}
                </span>
                {!isRolling && (
                  <span className="text-[7px] text-amber-300/60 bg-neutral-900 border border-neutral-800 px-1 py-0.5 rounded mt-1 font-mono">
                    {finalPlanet.keywords.slice(0, 2).join(' ')}
                  </span>
                )}
              </div>

              {/* Dice 2: Sign */}
              <div className="flex flex-col items-center relative z-10">
                <div className={`w-16 h-16 rounded-xl border flex items-center justify-center text-2xl font-bold bg-neutral-950/80 transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] ${
                  isRolling ? 'border-dashed border-amber-400 -rotate-12 scale-95 animate-pulse' : 'border-amber-500/45'
                }`}>
                  <span className="text-amber-200">{isRolling ? spinningSign : finalSign.symbol}</span>
                </div>
                <span className="text-[10px] font-serif text-neutral-450 mt-2">
                  {isRolling ? '星座面具...' : `星座: ${finalSign.name}`}
                </span>
                {!isRolling && (
                  <span className="text-[7px] text-amber-200/60 bg-neutral-900 border border-neutral-800 px-1 py-0.5 rounded mt-1 font-mono">
                    {finalSign.keywords.slice(0, 2).join(' ')}
                  </span>
                )}
              </div>

              {/* Dice 3: House */}
              <div className="flex flex-col items-center relative z-10">
                <div className={`w-16 h-16 rounded-xl border flex items-center justify-center text-lg font-bold bg-neutral-950/80 transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] ${
                  isRolling ? 'border-dashed border-amber-400 rotate-45 scale-95 animate-pulse' : 'border-amber-500/40'
                }`}>
                  <span className="text-amber-100 font-serif">{isRolling ? spinningHouse : `${finalHouse.num}宫`}</span>
                </div>
                <span className="text-[10px] font-serif text-neutral-450 mt-2">
                  {isRolling ? '生活领域...' : `宫位: ${finalHouse.name.split(' (')[0]}`}
                </span>
                {!isRolling && (
                  <span className="text-[7px] text-amber-100/60 bg-neutral-900 border border-neutral-800 px-1 py-0.5 rounded mt-1 font-mono">
                    宫位领域
                  </span>
                )}
              </div>

            </div>

            {hasRolled && !isRolling && !isViewingHistory && (
              <div className="flex gap-4 mt-4">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-750 bg-neutral-900/60 text-neutral-300 hover:text-amber-200 hover:border-amber-500/30 transition-all font-serif text-xs shadow-md cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重新求问骰灵
                </button>
              </div>
            )}
          </div>

          {/* AI Mystic Dice Interpretation Content */}
          <div className="w-full bg-neutral-900/40 border border-amber-500/10 backdrop-blur-xl rounded-2xl p-6 md:p-8 relative text-left">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
            
            <h3 className="text-sm font-serif font-medium text-amber-200 tracking-wider flex items-center gap-2 mb-6 pb-4 border-b border-neutral-800">
              <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
              星象骰印 · AI 占星师情绪洗礼与建议
            </h3>

            {isRolling || loadingInterpretation ? (
              <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
                <div className="relative w-16 h-16 rounded-full border border-amber-500/10 flex items-center justify-center bg-neutral-950/40">
                  <div className="absolute inset-0 rounded-full border-t border-r border-amber-500 animate-[spin_1.5s_linear_infinite]" />
                  <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-amber-200 font-serif tracking-widest animate-pulse">
                    {isRolling ? '骰子在星尘盅中闪现，能量磁场建立中...' : 'AI正在合成您的星图齿轮，寻找命运现实破局解毒药...'}
                  </p>
                  <p className="text-[10px] text-neutral-500 font-serif font-light">
                    {isRolling ? '12面占星骰子正在汲取宇宙命轨的波长' : '正在将行星驱动、星座滤镜和宫位领域交融，剖析最生动具体的落地行动建议'}
                  </p>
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
                  <Markdown>{finalInterpretation || '天际线已默，暂无启示。'}</Markdown>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

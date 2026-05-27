import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TarotCard, CardOrientation } from '../types';
import { TAROT_CARDS } from '../data/tarot';
import TarotCardView from './TarotCardView';
import { Sparkles, RefreshCw, Eye, MoveHorizontal, Info, Compass, Check } from 'lucide-react';

interface InteractiveDeckDrawProps {
  neededCardsCount: number;
  positionNames: string[];
  onDrawCompleted: (drawn: { card: TarotCard; orientation: CardOrientation; positionName: string }[]) => void;
  title?: string;
}

export default function InteractiveDeckDraw({
  neededCardsCount,
  positionNames,
  onDrawCompleted,
  title = "请感知当下潜意识的气流，拨动圆柱抽取卡牌"
}: InteractiveDeckDrawProps) {
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const [selectedMapping, setSelectedMapping] = useState<number[]>([]); // indices of TAROT_CARDS already drawn
  const [drawnResults, setDrawnResults] = useState<{ card: TarotCard; orientation: CardOrientation; positionName: string }[]>([]);
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);
  
  // 3D Cylinder rotation angle state
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(640);

  // Drag velocity & physics state
  const isDragActive = useRef(false);
  const startX = useRef(0);
  const startAngle = useRef(0);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const velocity = useRef(0);
  const rafId = useRef<number | null>(null);
  
  // Custom tap gesture tracking to fix browser-skipped click events
  const pressedCardRef = useRef<number | null>(null);
  const pressTimeRef = useRef<number>(0);
  const pressStartXRef = useRef<number>(0);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize and shuffle deck indices dynamically (78 cards)
  useEffect(() => {
    const initial = Array.from({ length: 78 }, (_, i) => i);
    // Fisher-Yates shuffle
    for (let i = initial.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [initial[i], initial[j]] = [initial[j], initial[i]];
    }
    setShuffledIndices(initial);
  }, [neededCardsCount]);

  // Responsive observation of the deck container
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width || 640);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Cleanup drift animation on unmount
  useEffect(() => {
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Drag & drop global pointer handlers
  useEffect(() => {
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      
      const now = Date.now();
      const deltaX = e.clientX - startX.current;
      const dt = now - lastPointerTime.current;

      if (Math.abs(deltaX) > 6) {
        isDragActive.current = true;
      }

      // Instantaneous angular velocity calculation
      if (dt > 10) {
        const dx = e.clientX - lastPointerX.current;
        // Convert physical speed to rotational speed (approx degrees per ms)
        velocity.current = (dx * 0.38) / dt;
        lastPointerX.current = e.clientX;
        lastPointerTime.current = now;
      }

      // Update cylinder angle
      setRotationAngle(startAngle.current + deltaX * 0.38);
    };

    const handleGlobalPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      setIsDragging(false);

      // Friction & momentum drift calculation
      if (Math.abs(velocity.current) > 0.05) {
        let currentVel = velocity.current;
        const decay = 0.95; // friction rate
        
        const tick = () => {
          setRotationAngle((prev) => prev + currentVel * 16); // 16ms frame duration approx
          currentVel *= decay;
          if (Math.abs(currentVel) > 0.005) {
            rafId.current = requestAnimationFrame(tick);
          } else {
            rafId.current = null;
          }
        };
        rafId.current = requestAnimationFrame(tick);
      }

      // Delay resetting the drag flag slightly so that the card's click handler detects it
      setTimeout(() => {
        isDragActive.current = false;
      }, 100);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handleGlobalPointerMove);
      window.addEventListener('pointerup', handleGlobalPointerUp);
      window.addEventListener('pointercancel', handleGlobalPointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
      window.removeEventListener('pointercancel', handleGlobalPointerUp);
    };
  }, [isDragging]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.target instanceof HTMLButtonElement) return; // Skip buttons like "reshuffle"
    if (e.button !== 0) return; // Only trigger for left clicks / primary touch
    setIsDragging(true);
    isDragActive.current = false;
    startX.current = e.clientX;
    startAngle.current = rotationAngle;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = Date.now();
    velocity.current = 0;

    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  };

  const handleCardSelection = (origIdx: number) => {
    if (currentIndex >= neededCardsCount) return;
    if (selectedMapping.includes(origIdx)) return;

    // Direct orientation (75% upright, 25% reversed)
    const isReversed = Math.random() > 0.75;
    const orientation: CardOrientation = isReversed ? 'reversed' : 'upright';
    const positionName = positionNames[currentIndex] || `卡牌 ${currentIndex + 1}`;

    const newDraw = {
      card: TAROT_CARDS[origIdx],
      orientation,
      positionName
    };

    const nextDrawn = [...drawnResults, newDraw];
    const nextSelected = [...selectedMapping, origIdx];

    setDrawnResults(nextDrawn);
    setSelectedMapping(nextSelected);

    if (currentIndex + 1 < neededCardsCount) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Completed drawing all needed cards
      onDrawCompleted(nextDrawn);
    }
  };

  // Re-shuffle deck
  const handleReshuffle = () => {
    const initial = Array.from({ length: 78 }, (_, i) => i);
    for (let i = initial.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [initial[i], initial[j]] = [initial[j], initial[i]];
    }
    setShuffledIndices(initial);
    setCurrentIndex(0);
    setSelectedMapping([]);
    setDrawnResults([]);
    setRotationAngle(0);
  };

  // Auto reset if needed count or positionNames change
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedMapping([]);
    setDrawnResults([]);
  }, [neededCardsCount, positionNames]);

  // Cylinder dimensions
  const radiusX = Math.min(containerWidth / 2 - 40, 380); // Responsive width bound
  const radiusY = 12; // Subtle concave curve elevation for 3D realism

  return (
    <div className="w-full flex flex-col items-center py-5 bg-neutral-950/40 rounded-2xl border border-amber-500/10 backdrop-blur-xl relative overflow-hidden">
      
      {/* Decorative starry layout highlights */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      
      {/* Dynamic guidance instructions */}
      <div className="w-full max-w-xl px-4 text-center z-10 mb-2">
        <div className="flex justify-center items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-300 font-serif">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            78张原著韦特全牌星空圆轴
          </span>
          <button 
            type="button"
            onClick={handleReshuffle}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[9px] text-neutral-400 hover:text-amber-300 hover:border-amber-500/30 transition-all cursor-pointer"
            title="重新洗牌"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            重新洗牌
          </button>
        </div>
        
        <h2 className="text-base md:text-lg font-medium tracking-widest text-amber-100 font-serif">
          {title}
        </h2>
        
        {currentIndex < neededCardsCount ? (
          <p className="text-[11px] text-amber-300/70 mt-1 font-serif flex items-center justify-center gap-2 flex-wrap">
            <span>正在抽取第 <strong className="text-amber-400 font-sans text-xs">{currentIndex + 1}</strong> / {neededCardsCount} 张卡牌</span>
            <span className="text-neutral-700">•</span>
            <span>当前欲求感应：<strong className="text-amber-300 underline font-sans text-xs">{positionNames[currentIndex] || `卡牌 ${currentIndex + 1}`}</strong></span>
          </p>
        ) : (
          <p className="text-xs text-teal-400 mt-1 font-serif">
            今日求问星神印记已完全凝聚，解盘开始。
          </p>
        )}
      </div>

      {/* Visual cylinder drag instruction badge */}
      <div className="text-[10px] text-neutral-500 font-serif flex items-center gap-1.5 justify-center z-10 mb-4 bg-neutral-950/40 px-3 py-1 rounded-full border border-neutral-900 select-none">
        <MoveHorizontal className="w-3.5 h-3.5 text-amber-500/40 animate-pulse" />
        <span>左右滑拖动滚动圆柱选择，点击前方亮起的卡牌直接抽取</span>
      </div>

      {/* DRAGGABLE CAROUSEL CONTAINER (Absolutely zero scrolling, fixed height block to fit standard viewport completely!) */}
      <div 
        ref={containerRef}
        onPointerDown={handlePointerDown}
        className="w-full h-[230px] relative select-none touch-none cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden z-20"
      >
        
        {/* Ambient starry backdrop guidelines inside drum */}
        <div className="absolute inset-y-4 w-[90%] pointer-events-none opacity-5 border-y border-dashed border-amber-500 rounded-full" />
        <div className="absolute inset-x-8 h-px bg-gradient-to-r from-transparent via-neutral-600/30 to-transparent pointer-events-none" />

        {/* Dynamic 3D fanned items containing exactly 78 cards */}
        {shuffledIndices.map((origIdx, showIdx) => {
          const card = TAROT_CARDS[origIdx];
          if (!card) return null;

          const isDrawn = selectedMapping.includes(origIdx);
          const isHovered = hoveredCardIndex === origIdx;

          // Math configuration for cylindrical projection
          const angle = (showIdx * (360 / 78)) + rotationAngle;
          const rad = (angle * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);

          // Card position coordinates
          const tx = sin * radiusX;
          const ty = cos * radiusY;

          // Trigonometric depth scaling (cos = 1 is closest, cos = -1 is furthest)
          const scale = 0.45 + (cos + 1) * 0.275; // Ranges from 0.45 to 1.0
          const opacity = isDrawn ? 0.08 : 0.12 + (cos + 1) * 0.44; // Back-half cards are dimmed; drawn is masked
          const zIndex = Math.round((cos + 1) * 100);

          // Make the card slant beautifully to form a pristine curved sphere/cylinder
          const cardRotation = sin * 18;

          // Interaction filter: only allow clicks and hovering on front-facing side to avoid misclicks
          const isFront = cos > 0.05;

          return (
            <div
              key={origIdx}
              onMouseEnter={() => isFront && !isDrawn && setHoveredCardIndex(origIdx)}
              onMouseLeave={() => setHoveredCardIndex(null)}
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                pressedCardRef.current = origIdx;
                pressTimeRef.current = Date.now();
                pressStartXRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (isFront && !isDrawn && pressedCardRef.current === origIdx) {
                  const duration = Date.now() - pressTimeRef.current;
                  const dist = Math.abs(e.clientX - pressStartXRef.current);
                  if (duration < 350 && dist < 12) {
                    handleCardSelection(origIdx);
                  }
                }
                pressedCardRef.current = null;
              }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '66px',
                height: '110px',
                marginLeft: '-33px',
                marginTop: '-55px',
                transform: `translate3d(${tx}px, ${ty}px, 0px) rotate(${cardRotation}deg) scale(${scale})`,
                zIndex: zIndex,
                opacity: opacity,
                pointerEvents: isFront && !isDrawn ? 'auto' : 'none',
                transition: isDragging ? 'none' : 'transform 0.2s ease-out, opacity 0.2s, z-index 0.2s',
                transformOrigin: 'center center',
              }}
              className={`rounded-lg cursor-pointer ${isFront ? 'shadow-[0_4px_10px_rgba(0,0,0,0.5)]' : ''}`}
            >
              {/* Highlight background glow */}
              {isHovered && isFront && (
                <div className="absolute inset-0 bg-amber-400/25 blur-md rounded-lg pointer-events-none z-0" />
              )}

              {/* Back cover face */}
              <TarotCardView
                isFlipped={false}
                size="sm"
                interactive={false}
                className={`h-full w-full rounded-md border text-neutral-400 bg-neutral-900 border-neutral-800 ${
                  isHovered && isFront ? 'border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.3)]' : ''
                }`}
              />

              {/* Indicator glow for interactive frontline card */}
              {isFront && !isDrawn && !isHovered && (
                <div className="absolute inset-x-0 bottom-0.5 flex justify-center pointer-events-none">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40 animate-ping" />
                </div>
              )}

              {/* Miniature selection indicator */}
              {isHovered && isFront && (
                <div className="absolute -top-1.5 -right-1.5 bg-amber-500 text-neutral-950 font-sans font-black text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-neutral-950 shadow-md">
                  ✨
                </div>
              )}
            </div>
          );
        })}

        {/* Static center target line to align cards */}
        <div className="absolute left-1/2 bottom-2 w-px h-8 bg-gradient-to-t from-amber-500/30 to-transparent transform -translate-x-1/2 pointer-events-none" />
        
      </div>

      {/* Status indicator gauge displaying active card count */}
      <div className="w-full max-w-xl px-5 flex justify-between items-center text-[9px] font-mono text-neutral-500 z-10 select-none">
        <span className="flex items-center gap-1 font-serif">
          <Compass className="w-3 h-3 text-amber-500/30 animate-spin-slow" />
          时空指针角: {Math.round(rotationAngle % 360)}°
        </span>
        <span className="font-serif">
          已抽卡束：{selectedMapping.length}张 / 宇宙余78
        </span>
      </div>

      {/* Progress timeline preview (bubbles representing drawn positions) */}
      <div className="mt-5 flex flex-wrap justify-center gap-2 z-10 px-4">
        {positionNames.map((pos, pIdx) => {
          const isDone = pIdx < currentIndex;
          const isCurrent = pIdx === currentIndex;
          
          return (
            <div 
              key={pIdx} 
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg border transition-all duration-300 ${
                isDone 
                  ? 'bg-amber-950/20 border-amber-500/20' 
                  : isCurrent 
                    ? 'bg-amber-500/10 border-amber-500/40 scale-102 shadow-[0_0_8px_rgba(245,158,11,0.12)]' 
                    : 'bg-neutral-950/40 border-neutral-850'
              }`}
            >
              <div className="flex items-center gap-1">
                <div className={`w-1 h-1 rounded-full ${isDone ? 'bg-amber-400' : isCurrent ? 'bg-amber-300 animate-pulse' : 'bg-neutral-800'}`} />
                <span className={`text-[10px] font-serif tracking-wider ${isCurrent ? 'text-amber-200 animate-pulse font-bold' : 'text-neutral-400'}`}>{pos}</span>
              </div>
              {drawnResults[pIdx] ? (
                <span className="text-[9px] font-serif text-amber-300 font-medium">{drawnResults[pIdx].card.name}</span>
              ) : (
                <span className="text-[9px] font-mono text-neutral-600">待抽</span>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}

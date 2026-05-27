import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TarotCard, CardOrientation } from '../types';
import { Star, Moon, Compass, Sun } from 'lucide-react';

interface TarotCardViewProps {
  card?: TarotCard;
  isFlipped: boolean;
  orientation?: CardOrientation;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export default function TarotCardView({
  card,
  isFlipped,
  orientation = 'upright',
  onClick,
  className = '',
  size = 'md',
  interactive = true,
}: TarotCardViewProps) {
  const [playBurst, setPlayBurst] = useState(false);

  useEffect(() => {
    if (isFlipped) {
      // Small staggered delay so the particle explosion bursts perfectly as the card rotates to face the user (around ~250ms)
      const delayTimer = setTimeout(() => {
        setPlayBurst(true);
      }, 250);

      const finishTimer = setTimeout(() => {
        setPlayBurst(false);
      }, 1600); // clear after duration

      return () => {
        clearTimeout(delayTimer);
        clearTimeout(finishTimer);
      };
    } else {
      setPlayBurst(false);
    }
  }, [isFlipped]);

  // Radius bound for particle spread based on card size
  const radiusValues = {
    sm: 60,
    md: 95,
    lg: 135,
  };
  const radius = radiusValues[size] || 95;

  const PARTICLE_TEMPLATES = [
    { char: '✦', color: 'text-amber-300 text-xs sm:text-sm' },
    { char: '✧', color: 'text-yellow-250 text-sm' },
    { char: '★', color: 'text-amber-400 text-[11px]' },
    { char: '•', color: 'text-amber-100 text-[9px]' },
    { char: '✦', color: 'text-amber-200 text-sm' },
    { char: '✨', color: 'text-amber-300 text-xs' },
  ];

  // Distribute 14 starry points beautifully on our celestial radial circle
  const particles = Array.from({ length: 14 }).map((_, i) => {
    const angle = (i * 360) / 14 + (Math.random() * 14 - 7);
    const rad = (angle * Math.PI) / 180;
    const distMultiplier = 0.45 + Math.random() * 0.75;
    const tx = Math.sin(rad) * radius * distMultiplier;
    // Slightly taller oval projection fits traditional narrow portrait card geometry elegantly
    const ty = -Math.cos(rad) * radius * distMultiplier * 1.35;
    
    const scale = 0.45 + Math.random() * 0.75;
    const rot = Math.random() * 720 - 360;
    const delay = Math.random() * 0.14;
    const duration = 0.85 + Math.random() * 0.45;
    const template = PARTICLE_TEMPLATES[i % PARTICLE_TEMPLATES.length];

    return {
      tx: `${Math.round(tx)}px`,
      ty: `${Math.round(ty)}px`,
      scale,
      rot: `${Math.round(rot)}deg`,
      delay: `${delay.toFixed(2)}s`,
      duration: `${duration.toFixed(2)}s`,
      template,
      id: i,
    };
  });

  // Dimensions based on size rating
  const dims = {
    sm: 'w-24 h-40 text-xs',
    md: 'w-36 h-60 text-sm',
    lg: 'w-52 h-84 text-base',
  }[size];

  // Element theme gradients and glyphs
  const getElementTheme = (elem?: string) => {
    switch (elem) {
      case 'fire':
        return {
          bg: 'from-amber-950/80 via-red-950/75 to-purple-950/80',
          border: 'border-amber-500/50',
          accent: 'text-amber-400',
          symbol: '▲',
          label: '火 Fire'
        };
      case 'water':
        return {
          bg: 'from-blue-950/80 via-indigo-950/75 to-teal-950/80',
          border: 'border-cyan-500/50',
          accent: 'text-cyan-400',
          symbol: '▼',
          label: '水 Water'
        };
      case 'air':
        return {
          bg: 'from-slate-900 via-indigo-950/75 to-purple-900',
          border: 'border-purple-400/50',
          accent: 'text-purple-300',
          symbol: '▲̵',
          label: '风 Air'
        };
      case 'earth':
        return {
          bg: 'from-emerald-950/80 via-stone-950/75 to-amber-950/80',
          border: 'border-emerald-500/50',
          accent: 'text-emerald-400',
          symbol: '▼̵',
          label: '土 Earth'
        };
      case 'spirit':
      default:
        return {
          bg: 'from-purple-950/80 via-neutral-950/80 to-indigo-950/85',
          border: 'border-amber-400/40',
          accent: 'text-amber-300',
          symbol: '✦',
          label: '灵 Spirit'
        };
    }
  };

  const theme = getElementTheme(card?.element);

  return (
    <div 
      onClick={interactive ? onClick : undefined}
      className={`relative perspective-1000 select-none ${dims} ${className} ${interactive ? 'cursor-pointer' : ''}`}
    >
      {/* Golden mystical burst animation styles */}
      <style>{`
        @keyframes golden-burst-particles {
          0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
            filter: drop-shadow(0 0 0px rgba(245, 158, 11, 0));
          }
          12% {
            opacity: 1;
            filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.95));
          }
          75% {
            opacity: 0.95;
          }
          100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(var(--scale)) rotate(var(--rot));
            opacity: 0;
            filter: drop-shadow(0 0 1px rgba(245, 158, 11, 0));
          }
        }
        @keyframes golden-radial-halo {
          0% {
            transform: translate(-50%, -50%) scale(0.15);
            opacity: 0;
            box-shadow: inset 0 0 10px rgba(245, 158, 11, 0), 0 0 0px rgba(245, 158, 11, 0);
          }
          30% {
            opacity: 0.9;
            box-shadow: inset 0 0 25px rgba(251, 191, 36, 0.55), 0 0 20px rgba(245, 158, 11, 0.7);
          }
          100% {
            transform: translate(-50%, -50%) scale(2.4);
            opacity: 0;
            box-shadow: inset 0 0 6px rgba(245, 158, 11, 0), 0 0 3px rgba(245, 158, 11, 0);
          }
        }
      `}</style>

      {/* Burst Effect overlay layer (high z-index, elements fly out dynamically) */}
      {playBurst && (
        <div className="absolute inset-0 overflow-visible pointer-events-none z-50">
          <div className="absolute left-1/2 top-1/2 w-4 h-4 overflow-visible pointer-events-none transform -translate-x-1/2 -translate-y-1/2">
            
            {/* Base radial shockwave ring expanding outward */}
            <div 
              className="absolute rounded-full border border-amber-400/50 bg-amber-500/5"
              style={{
                left: '50%',
                top: '50%',
                width: '70px',
                height: '70px',
                animation: 'golden-radial-halo 1.2s cubic-bezier(0.1, 0.82, 0.25, 1) forwards',
              }}
            />

            {/* Individual starry particles */}
            {particles.map((p) => (
              <span
                key={p.id}
                className={`absolute select-none pointer-events-none font-sans font-bold ${p.template.color}`}
                style={{
                  left: '50%',
                  top: '50%',
                  animation: 'golden-burst-particles var(--duration) cubic-bezier(0.15, 0.85, 0.35, 1) var(--delay) forwards',
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--scale': p.scale,
                  '--rot': p.rot,
                  '--duration': p.duration,
                  '--delay': p.delay,
                } as any}
              >
                {p.template.char}
              </span>
            ))}
          </div>
        </div>
      )}

      <motion.div
        className="w-full h-full relative duration-700 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 80 }}
      >
        {/* CARD BACK */}
        <div className="absolute inset-0 backface-hidden w-full h-full rounded-xl bg-gradient-to-b from-indigo-950 to-neutral-950 border border-amber-500/30 p-2.5 flex flex-col justify-between items-center shadow-[0_0_15px_rgba(30,27,75,0.7)] hover:border-amber-400/60 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all">
          <div className="w-full h-full border border-amber-500/10 rounded-lg p-2 flex flex-col justify-between items-center relative overflow-hidden bg-neutral-950/50">
            {/* Celestial stars decor */}
            <div className="absolute inset-0 opacity-15 flex flex-wrap justify-around items-center p-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Star key={i} className="w-3 h-3 text-amber-200 animate-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
              ))}
            </div>

            <div className="text-[10px] tracking-widest text-amber-500/40 uppercase font-serif">Tarot Healing</div>
            
            {/* Mystical centerpiece */}
            <div className="w-16 h-16 rounded-full border border-amber-500/20 flex items-center justify-center relative bg-indigo-950/40">
              <div className="absolute inset-1 rounded-full border border-dashed border-amber-500/35 animate-[spin_20s_linear_infinite]" />
              <Moon className="w-6 h-6 text-amber-200/90 relative z-10" />
            </div>

            <div className="text-[9px] tracking-wider text-amber-500/30 font-mono">☉ ☽ ☿ ♀ ♂ ♃ ♄</div>
          </div>
        </div>

        {/* CARD FRONT */}
        <div 
          className="absolute inset-0 backface-hidden w-full h-full rounded-xl border p-2.5 flex flex-col justify-between items-center shadow-[0_0_25px_rgba(0,0,0,0.8)] bg-gradient-to-b"
          style={{ 
            transform: 'rotateY(180deg)',
            borderColor: card ? 'rgba(217,119,6,0.45)' : 'rgba(244,63,94,0.45)'
          }}
        >
          {card ? (
            <div className={`w-full h-full border border-amber-500/15 rounded-lg p-2.5 flex flex-col justify-between relative overflow-hidden bg-gradient-to-b ${theme.bg}`}>
              {/* Orientation layout indicator */}
              <div className={`w-full h-full flex flex-col justify-between transition-transform duration-500 ${orientation === 'reversed' ? 'rotate-180' : ''}`}>
                
                {/* Header */}
                <div className="flex justify-between items-center z-10">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400/60">
                    N° {card.value}
                  </span>
                  <span className={`text-[10px] font-mono tracking-wider px-1.5 py-0.5 rounded bg-neutral-950/50 border border-neutral-800 ${theme.accent}`}>
                    {theme.symbol} {theme.label}
                  </span>
                </div>

                {/* Center Vector Illustration */}
                <div className="flex-1 flex flex-col items-center justify-center py-2 relative z-10">
                  <div className="w-16 h-16 rounded-full border border-amber-500/20 flex items-center justify-center relative bg-neutral-950/60 mb-2">
                    <Compass className="w-7 h-7 text-amber-400/70" />
                    <div className="absolute -inset-1 border border-dotted border-amber-500/20 rounded-full animate-[spin_30s_linear_infinite]" />
                  </div>
                  
                  {/* Card Title */}
                  <h3 className="text-sm font-medium tracking-widest text-amber-50 font-serif mt-1">
                    {card.name}
                  </h3>
                  <p className="text-[10px] font-mono tracking-wider text-amber-300/60 uppercase">
                    {card.englishName}
                  </p>
                </div>

                {/* Footer and Astro indicator */}
                <div className="text-center z-10">
                  <div className="inline-block px-2 py-0.5 rounded-full bg-neutral-950/60 border border-amber-500/10 text-[9px] text-amber-200/80 font-serif">
                    {card.astrology}
                  </div>
                  
                  <div className="mt-2 flex justify-center gap-1">
                    {(orientation === 'upright' ? card.uprightKeywords : card.reversedKeywords).slice(0, 3).map((kw, i) => (
                      <span key={i} className="text-[8px] bg-neutral-950/40 text-neutral-300 px-1 py-0.5 rounded border border-neutral-800/60">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
                
              </div>

              {/* Watermark in bg */}
              <div className="absolute -bottom-10 -right-10 opacity-[0.05] pointer-events-none">
                <Sun className="w-32 h-32 text-amber-100" />
              </div>
            </div>
          ) : (
            <div className="w-full h-full rounded-lg bg-neutral-950/90 flex flex-col justify-center items-center text-rose-400 text-xs">
              <span>未知能量</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

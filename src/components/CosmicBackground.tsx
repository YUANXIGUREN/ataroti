import { useEffect, useState } from 'react';

export default function CosmicBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate static stars once
    const newStars = Array.from({ length: 90 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
    }));
    setStars(newStars);

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized position relative to window
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 bg-neutral-950 overflow-hidden pointer-events-none z-0">
      {/* Mystical deep nebula background gradients */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full bg-indigo-950/20 blur-[120px] transition-transform duration-1000 ease-out"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div 
        className="absolute w-[400px] h-[400px] rounded-full bg-amber-950/15 blur-[100px] transition-transform duration-[1500ms] ease-out"
        style={{
          left: `${100 - mousePos.x}%`,
          top: `${100 - mousePos.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.85)_80%)]" />

      {/* Starfield */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-amber-50/70 animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.size > 2 ? '3s' : '5s'}`,
          }}
        />
      ))}

      {/* Decorative celestial grid pattern (Very delicate dark grey lines) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50%" cy="50%" r="30%" fill="none" stroke="currentColor" strokeWidth="1" className="text-amber-100" />
        <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" className="text-amber-100" />
        <circle cx="50%" cy="50%" r="10%" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-amber-100" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="0.5" className="text-amber-100" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="0.5" className="text-amber-100" />
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.3" className="text-amber-100" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.3" className="text-amber-100" />
      </svg>
    </div>
  );
}

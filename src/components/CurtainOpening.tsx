import { useEffect, useRef, useState } from 'react';

interface CurtainOpeningProps {
  onReveal: () => void;
  onComplete: () => void;
}

interface GoldenParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  phaseSpeed: number;
}

function CurtainPanelDrapeSvg({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <svg
      viewBox="0 0 240 480"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${isLeft ? '' : '-scale-x-100'}`}
    >
      <defs>
        <linearGradient id={`silkWave-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,253,248,0.0)" />
          <stop offset="28%" stopColor="rgba(255,253,248,0.28)" />
          <stop offset="56%" stopColor="rgba(182,146,120,0.16)" />
          <stop offset="84%" stopColor="rgba(255,253,248,0.22)" />
          <stop offset="100%" stopColor="rgba(164,124,102,0.24)" />
        </linearGradient>
        <linearGradient id={`roseGoldTrim-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EAD7B7" />
          <stop offset="50%" stopColor="#C99A86" />
          <stop offset="100%" stopColor="#A4735E" />
        </linearGradient>
      </defs>

      {/* Flowing vertical silk pleat highlights & shadow curves */}
      <path
        d="M0 0 C22 140, 12 310, 0 480 L58 480 C68 320, 56 150, 62 0 Z"
        fill={`url(#silkWave-${side})`}
      />
      <path
        d="M96 0 C114 150, 92 320, 108 480 L166 480 C158 320, 174 150, 162 0 Z"
        fill={`url(#silkWave-${side})`}
      />
      <path
        d="M192 0 C206 160, 198 330, 212 480 L240 480 L240 0 Z"
        fill="rgba(255,253,248,0.14)"
      />

      {/* Delicate rose-gold embroidered border along the center opening edge */}
      <path
        d="M236 0 C233 160, 238 320, 235 480"
        stroke={`url(#roseGoldTrim-${side})`}
        strokeWidth="3.2"
        fill="none"
      />
      <path
        d="M229 0 C226 160, 231 320, 228 480"
        stroke="#C99A86"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="4 6"
        fill="none"
      />
    </svg>
  );
}

export function CurtainOpening({ onReveal, onComplete }: CurtainOpeningProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'closed' | 'opening' | 'fading'>('closed');
  const phaseRef = useRef<'closed' | 'opening' | 'fading'>('closed');
  const openStartRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setPhase('fading');
      phaseRef.current = 'fading';
      onReveal();
      const t = window.setTimeout(() => onComplete(), 350);
      return () => window.clearTimeout(t);
    }

    // 1. Wait approximately 1 second with closed curtains covering the entire screen
    const openTimer = window.setTimeout(() => {
      setPhase('opening');
      phaseRef.current = 'opening';
      openStartRef.current = performance.now();
    }, 950);

    // 2. Smoothly reveal the invitation as curtains draw back
    const revealTimer = window.setTimeout(() => {
      onReveal();
    }, 2050);

    // 3. Fade out remaining glow & unmount cleanly
    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
      phaseRef.current = 'fading';
    }, 3200);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 3750);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onReveal, onComplete]);

  // Subtle cinematic sunlight glow & restrained floating golden particles during opening
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 768;
    const count = isMobile ? 22 : 34;

    const particles: GoldenParticle[] = Array.from({ length: count }, (_, idx) => {
      const nearCenter = idx < count * 0.65;
      return {
        x: width * 0.5 + (nearCenter ? (Math.random() - 0.5) * width * 0.25 : (Math.random() - 0.5) * width),
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.18 - Math.random() * 0.35,
        radius: 1.0 + Math.random() * 1.8,
        alpha: 0.32 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.016 + Math.random() * 0.02,
      };
    });

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const currentPhase = phaseRef.current;
      const openProgress =
        currentPhase === 'closed'
          ? 0
          : Math.min(1, (now - openStartRef.current) / 2250);

      // Subtle cinematic sunlight & golden glow expanding from behind the parting curtains
      const glowAlpha =
        currentPhase === 'closed'
          ? 0.24
          : currentPhase === 'opening'
          ? 0.52 * (1 - openProgress * 0.45)
          : 0.08;

      if (glowAlpha > 0.01) {
        const grad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.48,
          8,
          width * 0.5,
          height * 0.48,
          Math.max(width, height) * (0.24 + openProgress * 0.48)
        );
        grad.addColorStop(0, `rgba(255, 251, 240, ${glowAlpha})`);
        grad.addColorStop(0.45, `rgba(234, 215, 183, ${glowAlpha * 0.52})`);
        grad.addColorStop(1, 'rgba(201, 154, 134, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        p.phase += p.phaseSpeed;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) {
          p.y = height + 20;
          p.x = width * 0.5 + (Math.random() - 0.5) * width * 0.85;
        }
        const twinkle = (Math.sin(p.phase) + 1) * 0.5;
        const opacity = p.alpha * (0.35 + twinkle * 0.65);

        ctx.fillStyle = `rgba(201, 154, 134, ${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const isOpeningOrFading = phase === 'opening' || phase === 'fading';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 overflow-hidden pointer-events-none transition-opacity duration-500 ease-out ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ perspective: '1600px' }}
    >
      {/* Warm sunlit backing glowing gently behind the parting center seam */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.85)_0%,rgba(234,215,183,0.45)_55%,transparent_100%)] transition-opacity duration-[1600ms] ease-out ${
          isOpeningOrFading ? 'opacity-100' : 'opacity-25'
        }`}
      />

      {/* Left Champagne-Ivory Silk Wedding Curtain with 3D Flowing Fold Physics */}
      <div
        className="curtain-silk-ivory-left absolute -top-[2%] -bottom-[4%] left-0 w-[51%] will-change-transform origin-left"
        style={{
          transformStyle: 'preserve-3d',
          transform: isOpeningOrFading
            ? 'translate3d(-104%, 0, 0) scaleX(0.72) rotateY(16deg) skewY(1.4deg)'
            : 'translate3d(0, 0, 0) scaleX(1) rotateY(0deg) skewY(0deg)',
          transition:
            'transform 2350ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="silk-weave-overlay absolute inset-0" />
        <CurtainPanelDrapeSvg side="left" />
        {/* Soft golden edge glow */}
        <div className="absolute top-0 right-0 bottom-0 w-3 bg-gradient-to-l from-[#EAD7B7]/65 to-transparent blur-[3px]" />
      </div>

      {/* Right Champagne-Ivory Silk Wedding Curtain with 3D Flowing Fold Physics */}
      <div
        className="curtain-silk-ivory-right absolute -top-[2%] -bottom-[4%] right-0 w-[51%] will-change-transform origin-right"
        style={{
          transformStyle: 'preserve-3d',
          transform: isOpeningOrFading
            ? 'translate3d(104%, 0, 0) scaleX(0.72) rotateY(-16deg) skewY(-1.4deg)'
            : 'translate3d(0, 0, 0) scaleX(1) rotateY(0deg) skewY(0deg)',
          transition:
            'transform 2350ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="silk-weave-overlay absolute inset-0" />
        <CurtainPanelDrapeSvg side="right" />
        {/* Soft golden edge glow */}
        <div className="absolute top-0 left-0 bottom-0 w-3 bg-gradient-to-r from-[#EAD7B7]/65 to-transparent blur-[3px]" />
      </div>

      {/* Subtle Floating Golden Particles & Sunlit Reveal Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
}

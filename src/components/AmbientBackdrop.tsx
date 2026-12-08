import { useEffect, useRef, useState } from 'react';
import BLURRED_FLORAL_SRC from '../assets/images/invitation_floral_frame_1796334874424.jpg';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  opacity: number;
  color: string;
}

interface GoldenParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  phase: number;
  phaseSpeed: number;
  maxOpacity: number;
}

const PETAL_COLORS = [
  'rgba(232, 199, 197, 0.52)', // Dusty blush pink
  'rgba(255, 253, 248, 0.72)', // Warm ivory
  'rgba(234, 215, 183, 0.44)', // Soft champagne
];

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [floralBgError, setFloralBgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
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

    const petalCount = width < 768 ? 10 : 16;
    const particleCount = width < 768 ? 14 : 24;

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 6,
      speedY: 0.28 + Math.random() * 0.4,
      speedX: -0.1 + Math.random() * 0.2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.014,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.012,
      opacity: 0.4 + Math.random() * 0.35,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));

    const particles: GoldenParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.6,
      speedY: -0.14 - Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.014 + Math.random() * 0.018,
      maxOpacity: 0.28 + Math.random() * 0.32,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of particles) {
        s.y += s.speedY;
        s.phase += s.phaseSpeed;
        if (s.y < -20) {
          s.y = height + 20;
          s.x = Math.random() * width;
        }
        const pulse = (Math.sin(s.phase) + 1) * 0.5;
        const alpha = s.maxOpacity * (0.3 + pulse * 0.7);
        ctx.fillStyle = `rgba(201, 154, 134, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of petals) {
        p.swayPhase += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.32;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.65, p.size * 0.85, p.size * 0.55, 0, p.size * 0.85);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.55, -p.size * 0.85, -p.size * 0.65, 0, -p.size);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Warm ivory & soft champagne silk canvas */}
      <div className="absolute inset-0 luxury-ivory-canvas" />
      <div className="absolute inset-0 silk-weave-overlay" />

      {/* Soft blurred floral arrangement layer in background */}
      {!floralBgError && (
        <img
          src={BLURRED_FLORAL_SRC}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFloralBgError(true)}
          className="w-full h-full object-cover opacity-[0.14] blur-[6px] scale-105"
        />
      )}

      {/* Warm sunlit radial glow keeping central content bright and readable */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[min(95vw,920px)] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.95)_0%,rgba(234,215,183,0.28)_48%,transparent_75%)] blur-3xl" />

      {/* Delicate corner botanical white-rose & champagne ornaments */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute top-14 left-0 w-36 sm:w-52 h-auto opacity-35"
      >
        <path d="M18 170 C16 110, 48 54, 118 22" stroke="#C99A86" strokeWidth="1.2" strokeOpacity="0.55" />
        <path d="M38 118 C22 86, 36 52, 66 44 C58 74, 50 98, 38 118Z" fill="#E9DFD2" />
        <path d="M76 62 C72 34, 96 14, 128 18 C112 40, 96 54, 76 62Z" fill="#EAD7B7" opacity="0.7" />
        <circle cx="52" cy="76" r="22" fill="#FFFDF8" stroke="#EAD7B7" strokeWidth="1" />
        <circle cx="52" cy="76" r="11" fill="#E8C7C5" opacity="0.55" />
        <circle cx="90" cy="40" r="15" fill="#FFFDF8" stroke="#C99A86" strokeWidth="0.8" />
      </svg>

      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute bottom-6 right-0 w-36 sm:w-52 h-auto opacity-35 rotate-180"
      >
        <path d="M18 170 C16 110, 48 54, 118 22" stroke="#C99A86" strokeWidth="1.2" strokeOpacity="0.55" />
        <path d="M38 118 C22 86, 36 52, 66 44 C58 74, 50 98, 38 118Z" fill="#E9DFD2" />
        <path d="M76 62 C72 34, 96 14, 128 18 C112 40, 96 54, 76 62Z" fill="#EAD7B7" opacity="0.7" />
        <circle cx="52" cy="76" r="22" fill="#FFFDF8" stroke="#EAD7B7" strokeWidth="1" />
        <circle cx="52" cy="76" r="11" fill="#E8C7C5" opacity="0.55" />
        <circle cx="90" cy="40" r="15" fill="#FFFDF8" stroke="#C99A86" strokeWidth="0.8" />
      </svg>

      {/* Delicate floating rose petals & subtle golden particles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />
    </div>
  );
}

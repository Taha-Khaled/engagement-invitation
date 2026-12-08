import { motion } from 'motion/react';

export function RoyalCrestDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C99A86]/65" />
      <svg
        width="38"
        height="22"
        viewBox="0 0 38 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C99A86] shrink-0"
      >
        <path
          d="M19 2C16.5 6.5 13 9 8 11C13 13 16.5 15.5 19 20C21.5 15.5 25 13 30 11C25 9 21.5 6.5 19 2Z"
          stroke="currentColor"
          strokeWidth="1.15"
          fill="rgba(234,215,183,0.45)"
        />
        <circle cx="4" cy="11" r="1.5" fill="currentColor" opacity="0.65" />
        <circle cx="34" cy="11" r="1.5" fill="currentColor" opacity="0.65" />
        <circle cx="19" cy="11" r="2" fill="currentColor" />
      </svg>
      <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C99A86]/65" />
    </div>
  );
}

export function GoldenCornerFrame({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const rotationMap = {
    'top-left': '',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  };
  const posMap = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'bottom-right': 'bottom-3 right-3',
  };

  return (
    <svg
      width="54"
      height="54"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posMap[position]} ${rotationMap[position]} text-[#C99A86]/65`}
    >
      <path
        d="M2 54V18C2 9.16344 9.16344 2 18 2H54"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M8 46V20C8 13.3726 13.3726 8 20 8H46"
        stroke="#D2B48C"
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />
      <path
        d="M14 14C14 9 19 7 23 10C19 13 17 16 14 21C11 16 9 13 6 10C10 7 14 9 14 14Z"
        fill="rgba(232,199,197,0.38)"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function AnimatedWeddingRings({ size = 84 }: { size?: number }) {
  return (
    <div className="relative inline-flex items-center justify-center" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-[#EAD7B7]/50 blur-xl animate-soft-glow" />
      <motion.svg
        width={size}
        height={size * 0.65}
        viewBox="0 0 110 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <defs>
          <linearGradient id="roseChampagneRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9C6D59" />
            <stop offset="38%" stopColor="#EAD7B7" />
            <stop offset="68%" stopColor="#C99A86" />
            <stop offset="100%" stopColor="#9C6D59" />
          </linearGradient>
        </defs>

        <motion.g
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '42px 40px' }}
        >
          <circle
            cx="42"
            cy="40"
            r="21"
            stroke="url(#roseChampagneRing)"
            strokeWidth="3.1"
          />
          <circle
            cx="42"
            cy="40"
            r="17.5"
            stroke="#FFFDF8"
            strokeWidth="0.7"
            opacity="0.75"
          />
        </motion.g>

        <motion.g
          animate={{ rotate: [1.5, -1.5, 1.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '68px 40px' }}
        >
          <circle
            cx="68"
            cy="40"
            r="21"
            stroke="url(#roseChampagneRing)"
            strokeWidth="3.1"
          />
          <circle
            cx="68"
            cy="40"
            r="17.5"
            stroke="#FFFDF8"
            strokeWidth="0.7"
            opacity="0.75"
          />
          <path
            d="M68 7L75 14L68 20L61 14L68 7Z"
            fill="#FFFDF8"
            stroke="url(#roseChampagneRing)"
            strokeWidth="1.3"
          />
          <path d="M61 14H75M68 7V20" stroke="#C99A86" strokeWidth="0.7" opacity="0.65" />
        </motion.g>

        <motion.path
          d="M55 6L56.5 10.5L61 12L56.5 13.5L55 18L53.5 13.5L49 12L53.5 10.5L55 6Z"
          fill="#C99A86"
          animate={{ opacity: [0.35, 0.9, 0.35], scale: [0.85, 1.12, 0.85] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '55px 12px' }}
        />
      </motion.svg>
    </div>
  );
}

export function AnimatedGoldenHeart() {
  return (
    <div className="relative inline-flex items-center justify-center" aria-hidden="true">
      <motion.div
        className="absolute w-20 h-20 rounded-full bg-[#E8C7C5]/45 blur-xl"
        animate={{ scale: [1, 1.24, 1], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.svg
        width="54"
        height="50"
        viewBox="0 0 54 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="roseGoldHeartFill" x1="0" y1="0" x2="54" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAD7B7" />
            <stop offset="48%" stopColor="#C99A86" />
            <stop offset="100%" stopColor="#A4735E" />
          </linearGradient>
        </defs>
        <path
          d="M27 46C27 46 5 32.5 5 16.8C5 10.2 10.2 5 16.6 5C20.8 5 24.5 7.2 27 10.7C29.5 7.2 33.2 5 37.4 5C43.8 5 49 10.2 49 16.8C49 32.5 27 46 27 46Z"
          fill="url(#roseGoldHeartFill)"
          stroke="#FFFDF8"
          strokeWidth="1.3"
        />
        <path
          d="M15 14C15 11.8 16.8 10 19 10"
          stroke="#FFFDF8"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.8"
        />
      </motion.svg>
    </div>
  );
}

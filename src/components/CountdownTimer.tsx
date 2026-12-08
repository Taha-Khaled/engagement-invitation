import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

// Saturday, 26 December 2026 — 7:00 PM
const TARGET_DATE_MS = new Date(2026, 11, 26, 19, 0, 0).getTime();

function calculateTimeLeft(): TimeLeft {
  const diff = TARGET_DATE_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isReached: false,
  };
}

export function CountdownTimer({ revealed }: { revealed: boolean }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (timeLeft.isReached) {
    return (
      <div className="py-5 px-8 rounded-2xl bg-[#FFFDF8]/90 border border-[#EAD7B7] text-center shadow-sm">
        <p className="font-[family-name:var(--font-serif-luxury)] text-xl sm:text-2xl text-[#A4735E] font-medium">
          The Engagement Celebration Has Begun
        </p>
      </div>
    );
  }

  const units = [
    { value: timeLeft.days, label: 'DAYS' },
    { value: timeLeft.hours, label: 'HOURS' },
    { value: timeLeft.minutes, label: 'MINUTES' },
    { value: timeLeft.seconds, label: 'SECONDS' },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-xl mx-auto w-full"
      aria-label="Countdown to engagement celebration"
    >
      {units.map((unit, idx) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.55 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center justify-center rounded-xl bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#EAD7B7] py-3.5 px-2 sm:py-5 sm:px-4 shadow-[0_10px_26px_-14px_rgba(164,115,94,0.22)]"
        >
          <span className="text-gold-foil font-[family-name:var(--font-serif-luxury)] text-2xl sm:text-4xl md:text-[2.5rem] font-semibold leading-none tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-2.5 text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#6E5A52] font-medium">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

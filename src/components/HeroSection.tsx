import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { AnimatedWeddingRings, GoldenCornerFrame, RoyalCrestDivider } from './OrnamentalMotifs';
import { CountdownTimer } from './CountdownTimer';

export function HeroSection({ revealed }: { revealed: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-3.5rem)] flex items-center justify-center overflow-hidden py-12 sm:py-16 px-4 sm:px-6"
    >
      {/* Subtle sunlit champagne & dusty blush radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.95)_0%,rgba(232,199,197,0.35)_45%,transparent_75%)] blur-3xl"
      />

      {/* Main Royal Framed Hero Centerpiece */}
      <motion.div
        style={{ y: cardY }}
        className="relative z-10 max-w-4xl w-full mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={
            revealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.98 }
          }
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl border border-[#EAD7B7] bg-[#FFFDF8]/90 backdrop-blur-md px-5 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_60px_-24px_rgba(164,115,94,0.22)]"
        >
          {/* Inner delicate rose-gold hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl border border-[#C99A86]/25"
          />

          <GoldenCornerFrame position="top-left" />
          <GoldenCornerFrame position="top-right" />
          <GoldenCornerFrame position="bottom-left" />
          <GoldenCornerFrame position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Together With Our Families */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="font-[family-name:var(--font-display)] text-sm sm:text-lg tracking-[0.26em] uppercase text-[#6E5A52] font-medium"
            >
              TOGETHER WITH OUR FAMILIES
            </motion.p>

            <RoyalCrestDivider className="my-4 sm:my-5" />

            {/* WE ARE GETTING ENGAGED */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.18em' }}
              animate={
                revealed
                  ? { opacity: 1, letterSpacing: '0.32em' }
                  : { opacity: 0, letterSpacing: '0.18em' }
              }
              transition={{ duration: 0.9, delay: 0.22 }}
              className="font-[family-name:var(--font-display)] text-xs sm:text-sm font-semibold uppercase text-[#A4735E]"
            >
              WE ARE GETTING ENGAGED
            </motion.p>

            {/* Animated Wedding Rings */}
            <div className="mt-5 mb-3">
              <AnimatedWeddingRings size={84} />
            </div>

            {/* Couple Names: Strictly One Single Line, Medium Refined Font */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={
                revealed
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.95, y: 10 }
              }
              transition={{ duration: 1.0, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="font-[family-name:var(--font-serif-luxury)] text-[clamp(1.55rem,5.4vw,2.65rem)] font-semibold leading-[1.2] py-2 text-gold-foil whitespace-nowrap"
            >
              Gasser &amp; Habiba
            </motion.h1>

            {/* Romantic Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl md:text-[1.7rem] italic text-[#6E5A52]"
            >
              Two Hearts, One Beautiful Story
            </motion.p>

            {/* Prominent Event Date */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.85, delay: 0.55 }}
              className="mt-7 pt-6 border-t border-[#EAD7B7] w-full max-w-md flex flex-col items-center"
            >
              <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold tracking-[0.34em] uppercase text-[#A4735E]">
                SATURDAY
              </p>
              <p className="mt-1 font-[family-name:var(--font-serif-luxury)] text-xl sm:text-2xl font-medium tracking-[0.18em] text-[#3A2D28]">
                26 DECEMBER 2026
              </p>
            </motion.div>

            {/* Real-time Countdown Timer */}
            <div className="mt-8 w-full">
              <CountdownTimer revealed={revealed} />
            </div>

            {/* Smooth scroll prompt */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-9"
            >
              <a
                href="#invitation"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-[#C99A86]/55 bg-[#F8F5EF] text-[#3A2D28] text-sm sm:text-base font-medium hover:bg-[#E9DFD2]/70 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>View Invitation</span>
                <ChevronDown className="w-4 h-4 text-[#A4735E]" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

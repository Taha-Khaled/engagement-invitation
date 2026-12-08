import { motion } from 'motion/react';
import { AnimatedGoldenHeart, RoyalCrestDivider } from './OrnamentalMotifs';

export function ClosingSection() {
  return (
    <section
      id="closing"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-8 border-t border-[#EAD7B7]/75 bg-gradient-to-b from-[#FFFDF8] via-[#F8F5EF] to-[#E9DFD2]/55 text-center"
    >
      {/* Warm champagne & blush ambient glow behind heart */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,540px)] h-[320px] rounded-full bg-gradient-to-tr from-[#EAD7B7]/40 via-[#E8C7C5]/35 to-[#FFFDF8]/75 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
      >
        <AnimatedGoldenHeart />

        <h2 className="mt-7 font-[family-name:var(--font-display)] text-2xl sm:text-4xl italic font-medium text-[#3A2D28] leading-relaxed text-balance">
          “The Beginning of Forever &amp; Our Most Beautiful Chapter”
        </h2>

        <RoyalCrestDivider className="my-6" />

        <p className="font-[family-name:var(--font-serif-luxury)] text-2xl sm:text-3xl md:text-4xl font-semibold text-gold-foil py-1 whitespace-nowrap">
          Gasser &amp; Habiba
        </p>

        <p className="mt-4 font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-[0.28em] text-[#A4735E] tabular-nums">
          26.12.2026
        </p>

        <div className="mt-12 pt-6 border-t border-[#EAD7B7] w-full max-w-md flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#6E5A52]">
          <a href="#hero" className="hover:text-[#A4735E] transition-colors">
            Top
          </a>
          <span aria-hidden="true">·</span>
          <a href="#invitation" className="hover:text-[#A4735E] transition-colors">
            Invitation
          </a>
          <span aria-hidden="true">·</span>
          <a href="#details" className="hover:text-[#A4735E] transition-colors">
            Details
          </a>
          <span aria-hidden="true">·</span>
          <a href="#location" className="hover:text-[#A4735E] transition-colors">
            Location
          </a>
        </div>
      </motion.div>
    </section>
  );
}

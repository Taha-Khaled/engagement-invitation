import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { GoldenCornerFrame, RoyalCrestDivider } from './OrnamentalMotifs';

const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=30.036446,31.251518';

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative py-16 sm:py-24 px-4 sm:px-8 border-t border-[#EAD7B7]/80 bg-gradient-to-b from-[#E9DFD2]/45 via-[#F8F5EF] to-[#FFFDF8] text-center"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl border border-[#EAD7B7] bg-[#FFFDF8]/95 backdrop-blur-sm px-6 py-12 sm:px-12 sm:py-16 shadow-[0_22px_56px_-22px_rgba(164,115,94,0.22)]"
        >
          <GoldenCornerFrame position="top-left" />
          <GoldenCornerFrame position="top-right" />
          <GoldenCornerFrame position="bottom-left" />
          <GoldenCornerFrame position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Animated Rose-Gold & Champagne Location Pin */}
            <div className="relative w-20 h-20 flex items-center justify-center mb-5" aria-hidden="true">
              <motion.span
                className="absolute inset-0 rounded-full border border-[#C99A86]/45"
                animate={{ scale: [0.85, 1.45], opacity: [0.65, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute inset-2 rounded-full bg-[#EAD7B7]/55 blur-md"
                animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.45, 0.8, 0.45] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#EAD7B7] via-[#C99A86] to-[#A4735E] flex items-center justify-center text-[#FFFDF8] shadow-[0_10px_24px_-6px_rgba(164,115,94,0.4)] border border-[#FFFDF8]/80"
              >
                <MapPin className="w-7 h-7 stroke-[2]" />
              </motion.div>
            </div>

            <h2
              id="location-heading"
              className="font-[family-name:var(--font-serif-luxury)] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.14em] text-[#3A2D28] text-balance"
            >
              OUR CELEBRATION LOCATION
            </h2>

            <RoyalCrestDivider className="my-5" />

            <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl italic text-[#6E5A52]">
              “Tap below to find your way to us”
            </p>

            {/* Prominent Champagne & Rose-Gold Clickable GPS Button */}
            <div className="relative mt-9 w-full sm:w-auto flex justify-center">
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.03, 0.98] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#EAD7B7]/55 via-[#E8C7C5]/50 to-[#C99A86]/45 blur-md"
              />
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-xl bg-gradient-to-r from-[#A4735E] via-[#C99A86] to-[#A4735E] text-[#FFFDF8] text-sm sm:text-base font-semibold tracking-[0.15em] uppercase shadow-[0_12px_28px_-8px_rgba(164,115,94,0.45)] hover:brightness-105 active:scale-[0.99] transition-all min-h-[56px] whitespace-nowrap"
              >
                <Navigation className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>GET DIRECTIONS – OPEN GPS</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

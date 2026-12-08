import { useState } from 'react';
import { motion } from 'motion/react';
import { GoldenCornerFrame, RoyalCrestDivider } from './OrnamentalMotifs';
import STATIONERY_IMG_SRC from '../assets/images/invitation_floral_frame_1796334874424.jpg';
import RINGS_IMG_SRC from '../assets/images/rings_golden_crest_1796334875057.jpg';

export function InvitationMessageSection() {
  const [stationeryError, setStationeryError] = useState(false);
  const [ringsError, setRingsError] = useState(false);

  return (
    <section
      id="invitation"
      className="relative py-16 sm:py-24 px-4 sm:px-8 border-t border-[#EAD7B7]/70 bg-[#F8F5EF]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Romantic Invitation Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative rounded-2xl bg-[#FFFDF8] border border-[#EAD7B7] p-8 sm:p-12 md:p-14 flex flex-col justify-center items-center text-center shadow-[0_18px_46px_-24px_rgba(164,115,94,0.2)]"
          >
            <GoldenCornerFrame position="top-left" />
            <GoldenCornerFrame position="top-right" />
            <GoldenCornerFrame position="bottom-left" />
            <GoldenCornerFrame position="bottom-right" />

            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#A4735E]">
              A Royal Invitation
            </p>

            <h2 className="mt-3 font-[family-name:var(--font-serif-luxury)] text-3xl sm:text-4xl font-medium text-[#3A2D28] text-balance">
              Celebrate With Us
            </h2>

            <RoyalCrestDivider className="my-6" />

            <blockquote className="max-w-xl mx-auto space-y-6">
              <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl md:text-[1.68rem] leading-[1.7] text-[#3A2D28] font-normal">
                “With hearts full of joy and gratitude, we invite you to celebrate a beautiful new chapter in our lives.”
              </p>

              <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl italic font-medium text-[#A4735E]">
                “Your presence will make our special day even more unforgettable.”
              </p>
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[#EAD7B7] w-full max-w-sm flex flex-col items-center">
              <span className="font-[family-name:var(--font-serif-luxury)] text-2xl sm:text-3xl font-semibold text-gold-foil whitespace-nowrap">
                Gasser &amp; Habiba
              </span>
              <span className="mt-1.5 font-[family-name:var(--font-display)] text-sm sm:text-base italic text-[#6E5A52]">
                With all our love and gratitude
              </span>
            </div>
          </motion.div>

          {/* Right Column: White Roses & Blush Floral Spread */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#EAD7B7] bg-[#FFFDF8] aspect-[4/3] shadow-[0_18px_44px_-24px_rgba(164,115,94,0.2)]">
              {!stationeryError ? (
                <img
                  src={STATIONERY_IMG_SRC}
                  alt="White and blush roses arranged around ivory wedding stationery"
                  referrerPolicy="no-referrer"
                  onError={() => setStationeryError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F5EF] to-[#E8C7C5]/40 p-6 text-center">
                  <p className="font-[family-name:var(--font-serif-luxury)] text-2xl font-semibold text-[#A4735E] whitespace-nowrap">
                    Gasser &amp; Habiba
                  </p>
                  <p className="text-sm text-[#6E5A52] mt-1">26 December 2026</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch rounded-2xl border border-[#EAD7B7] bg-[#FFFDF8] p-4 shadow-[0_18px_44px_-24px_rgba(164,115,94,0.18)] flex-1">
              <div className="sm:col-span-1 lg:col-span-5 relative overflow-hidden rounded-xl aspect-square bg-[#F8F5EF]">
                {!ringsError ? (
                  <img
                    src={RINGS_IMG_SRC}
                    alt="Two intertwined champagne gold diamond engagement rings on ivory silk with soft blush petals"
                    referrerPolicy="no-referrer"
                    onError={() => setRingsError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#F8F5EF] text-[#A4735E] font-serif text-lg">
                    G &amp; H
                  </div>
                )}
              </div>

              <div className="sm:col-span-1 lg:col-span-7 flex flex-col justify-center px-2 py-2 text-center sm:text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A4735E] font-semibold">
                  The Promise
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-serif-luxury)] text-lg sm:text-xl text-[#3A2D28] font-medium">
                  Bound in Grace &amp; Light
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-base text-[#6E5A52] leading-relaxed">
                  A timeless vow of love and devotion, celebrated amidst family, white roses, and soft sunlight.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

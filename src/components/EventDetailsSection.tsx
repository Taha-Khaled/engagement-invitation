import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Heart, MapPin, Sparkles, CalendarPlus } from 'lucide-react';
import { RoyalCrestDivider } from './OrnamentalMotifs';
import { downloadEngagementCalendarInvite } from '../utils/calendar';
import VENUE_IMG_SRC from '../assets/images/celebration_venue_ambience_1796334874705.jpg';

export function EventDetailsSection() {
  const [venueImgError, setVenueImgError] = useState(false);

  const details = [
    {
      icon: Heart,
      label: 'Couple',
      valuePrimary: 'Gasser & Habiba',
      valueSecondary: 'Celebrating Together With Our Families',
      highlight: true,
    },
    {
      icon: Sparkles,
      label: 'Occasion',
      valuePrimary: 'Engagement Celebration',
      valueSecondary: 'An Evening of Elegance & Joy',
      highlight: false,
    },
    {
      icon: Calendar,
      label: 'Date',
      valuePrimary: 'Saturday, 26 December 2026',
      valueSecondary: 'Save the Date',
      highlight: false,
    },
    {
      icon: Clock,
      label: 'Starting Time',
      valuePrimary: '7:00 PM Onwards',
      valueSecondary: 'Exact timing to be confirmed',
      highlight: false,
    },
    {
      icon: MapPin,
      label: 'Celebration Location',
      valuePrimary: 'Direct GPS Navigation',
      valueSecondary: 'Tap Get Directions at the bottom of the invitation',
      highlight: false,
    },
  ];

  return (
    <section
      id="details"
      className="relative py-16 sm:py-24 px-4 sm:px-8 border-t border-[#EAD7B7]/70 bg-[#FFFDF8]/75"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#A4735E]">
            Celebration Itinerary
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-serif-luxury)] text-3xl sm:text-4xl md:text-5xl font-medium text-[#3A2D28] text-balance">
            Event Details
          </h2>
          <RoyalCrestDivider className="mt-5" />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Reception Ambience Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl overflow-hidden border border-[#EAD7B7] bg-[#F8F5EF] shadow-[0_18px_46px_-24px_rgba(164,115,94,0.22)]"
          >
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
              {!venueImgError ? (
                <img
                  src={VENUE_IMG_SRC}
                  alt="Wedding celebration reception hall decorated with white roses and chandeliers"
                  referrerPolicy="no-referrer"
                  onError={() => setVenueImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F8F5EF] to-[#EAD7B7]/40 p-8 text-center">
                  <p className="font-[family-name:var(--font-serif-luxury)] text-2xl text-[#A4735E]">
                    An Evening of Elegance
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2D28]/72 via-[#3A2D28]/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#FFFDF8]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#EAD7B7]">
                  Save the Evening
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif-luxury)] text-2xl font-medium tabular-nums">
                  26 · 12 · 2026
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#FFFDF8] border-t border-[#EAD7B7] flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-sm font-semibold text-[#3A2D28]">
                  Mark Your Calendar
                </p>
                <p className="text-xs text-[#6E5A52]">
                  Download an instant calendar reminder
                </p>
              </div>
              <button
                type="button"
                onClick={downloadEngagementCalendarInvite}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#A4735E] text-[#FFFDF8] text-sm font-medium hover:bg-[#8E614E] transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                <span>Add to Calendar</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Structured Details List */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7 rounded-2xl border border-[#EAD7B7] bg-[#FFFDF8]/92 backdrop-blur-sm p-6 sm:p-10 shadow-[0_18px_46px_-24px_rgba(164,115,94,0.18)] flex flex-col justify-center"
          >
            <dl className="divide-y divide-[#EAD7B7]/80">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <dt className="flex items-center gap-3 text-[#A4735E] shrink-0">
                      <span className="w-9 h-9 rounded-full bg-[#F8F5EF] border border-[#EAD7B7] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#6E5A52] font-semibold">
                        {item.label}
                      </span>
                    </dt>

                    <dd className="sm:text-right">
                      <p
                        className={
                          item.highlight
                            ? 'font-[family-name:var(--font-serif-luxury)] text-2xl sm:text-3xl font-semibold text-gold-foil whitespace-nowrap'
                            : 'font-[family-name:var(--font-serif-luxury)] text-lg sm:text-xl font-medium text-[#3A2D28]'
                        }
                      >
                        {item.valuePrimary}
                      </p>
                      <p className="text-sm text-[#6E5A52] mt-0.5 italic">
                        {item.valueSecondary}
                      </p>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

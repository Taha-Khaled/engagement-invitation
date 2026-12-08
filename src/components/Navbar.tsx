import { downloadEngagementCalendarInvite } from '../utils/calendar';

export function Navbar({ revealed }: { revealed: boolean }) {
  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#EAD7B7]/80 transition-opacity duration-700 ${
        revealed ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-[family-name:var(--font-serif-luxury)] text-lg sm:text-xl font-semibold text-[#9C6D59] whitespace-nowrap shrink-0 tracking-wide hover:opacity-80 transition-opacity"
        >
          Gasser &amp; Habiba
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E5A52]"
        >
          <a
            href="#hero"
            className="whitespace-nowrap shrink-0 hover:text-[#9C6D59] transition-colors py-1 border-b border-transparent hover:border-[#C99A86]"
          >
            Home
          </a>
          <a
            href="#invitation"
            className="whitespace-nowrap shrink-0 hover:text-[#9C6D59] transition-colors py-1 border-b border-transparent hover:border-[#C99A86]"
          >
            Invitation
          </a>
          <a
            href="#details"
            className="whitespace-nowrap shrink-0 hover:text-[#9C6D59] transition-colors py-1 border-b border-transparent hover:border-[#C99A86]"
          >
            Event Details
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 hover:text-[#9C6D59] transition-colors py-1 border-b border-transparent hover:border-[#C99A86]"
          >
            Location
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={downloadEngagementCalendarInvite}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#A4735E] text-[#FFFDF8] text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:bg-[#8E614E] transition-colors shadow-sm min-h-[40px] cursor-pointer"
          >
            Save the Date
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CurtainOpening } from './components/CurtainOpening';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { ClosingSection } from './components/ClosingSection';
import { LocationSection } from './components/LocationSection';
import { BackgroundMusicProvider } from './contexts/BackgroundMusicContext';

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [curtainsMounted, setCurtainsMounted] = useState(true);

  const handleReveal = useCallback(() => {
    setRevealed(true);
  }, []);

  const handleCurtainsComplete = useCallback(() => {
    setCurtainsMounted(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundMusicProvider revealed={revealed}>
        <div className="relative min-h-screen bg-[#FFFDF8] text-[#3A2D28] overflow-x-clip">
          {curtainsMounted && (
            <CurtainOpening
              onReveal={handleReveal}
              onComplete={handleCurtainsComplete}
            />
          )}

          <div
            className={`transition-opacity duration-1000 ease-out ${
              revealed ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!revealed}
          >
            <AmbientBackdrop />
            <Navbar revealed={revealed} />
            <main className="relative z-10">
              <HeroSection revealed={revealed} />
              <InvitationMessageSection />
              <EventDetailsSection />
              <ClosingSection />
              <LocationSection />
            </main>
          </div>
        </div>
      </BackgroundMusicProvider>
    </MotionConfig>
  );
}

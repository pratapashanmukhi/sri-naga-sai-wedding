import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import OpeningInvitation from './sections/OpeningInvitation';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import FamilySection from './sections/FamilySection';
import CountdownSection from './sections/CountdownSection';
import EventsSection from './sections/EventsSection';
import VenueSection from './sections/VenueSection';
import RsvpSection from './sections/RsvpSection';
import ThankYouSection from './sections/ThankYouSection';
import MusicToggle from './components/MusicToggle';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const { isPlaying, startMusic, toggleMusic } = useBackgroundMusic();

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#49382E]">
      <AnimatePresence>
        {!hasOpened && (
          <OpeningInvitation
            onOpen={() => setHasOpened(true)}
            onStartMusic={startMusic}
          />
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <HeroSection hasOpened={hasOpened} />
        <FamilySection />
        <CountdownSection />
        <EventsSection />
        <VenueSection />
        <RsvpSection />
      </main>

      <ThankYouSection />

      {hasOpened && <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />}
    </div>
  );
}

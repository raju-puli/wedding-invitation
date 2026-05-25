import React, { useState } from 'react';
import Curtain from '../components/wedding/Curtain';
import FloatingParticles from '../components/wedding/FloatingParticles';
import MusicPlayer from '../components/wedding/MusicPlayer';
import ScrollIndicator from '../components/wedding/ScrollIndicator';
import Hero from '../components/wedding/Hero';
import ScratchDate from '../components/wedding/ScratchDate';
import Countdown from '../components/wedding/Countdown';
import Invitation from '../components/wedding/Invitation';
import Families from '../components/wedding/Families';
import Venue from '../components/wedding/Venue';
import Footer from '../components/wedding/Footer';

export default function Home() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  const handleOpen = () => {
    setCurtainOpen(true);
    // slight delay so curtain fully departs before content fades in
    setTimeout(() => setContentVisible(true), 50);
  };

  return (
    <div className="min-h-screen bg-obsidian overflow-x-hidden">
      <Curtain isOpen={curtainOpen} onOpen={handleOpen} />

      {curtainOpen && <MusicPlayer shouldPlay={curtainOpen} />}
      {curtainOpen && <FloatingParticles />}
      {curtainOpen && <ScrollIndicator />}

      {curtainOpen && (
        <main style={{ opacity: contentVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
          {/* 1. Hero — couple names, no date/place */}
          <Hero />
          {/* 2. Scratch to reveal date */}
          <ScratchDate />
          {/* 3. Countdown + Bible verse */}
          <Countdown />
          {/* 4. Invitation greetings with borders */}
          <Invitation />
          {/* 5. Families section */}
          <Families />
          {/* 6. Location map */}
          <Venue />
          {/* 7. Footer */}
          <Footer />
        </main>
      )}
    </div>
  );
}
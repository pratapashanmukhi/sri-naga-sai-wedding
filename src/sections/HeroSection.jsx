import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, CalendarHeart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import SpectaclesCoupleScene from '../components/SpectaclesCoupleScene';
import { MangoLeafToran, GoldDivider, LordGaneshaMotif } from '../components/IndianMotifs';
import FloatingPetals from '../animations/FloatingPetals';

export default function HeroSection({ hasOpened }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-between pt-20 pb-12 px-4 sm:px-6 overflow-hidden paper-texture"
    >
      {/* Top Traditional Toran */}
      <div className="w-full max-w-6xl mx-auto pointer-events-none -mt-2">
        <MangoLeafToran />
      </div>

      <FloatingPetals count={8} />

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center mb-2"
        >
          <LordGaneshaMotif className="w-14 h-14" />
          <span className="text-[10px] tracking-[0.24em] uppercase text-[#B69A62] font-medium mt-0.5">
            Sri Ganeshaya Namah
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#8E733E] font-medium"
        >
          Two Souls, One Beautiful Beginning
        </motion.p>

        {/* Top Dates Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 rounded-full bg-[#FFFDF8]/90 border border-[#B69A62]/45 text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#49382E] shadow-sm"
        >
          <span className="font-medium">20 Feb 2027 · Dinner (Night)</span>
          <span className="text-[#B69A62] hidden sm:inline">•</span>
          <span className="font-semibold text-[#8E733E]">
            21 Feb 2027 · 12:25 AM Muhurtham (Midnight)
          </span>
        </motion.div>

        {/* Animated Spectacles Couple */}
        <div className="w-full my-2 sm:my-4">
          <SpectaclesCoupleScene
            variant="hero"
            showNames={false}
            playChoreography={hasOpened}
          />
        </div>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-2"
        >
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-[#49382E] tracking-wide leading-tight">
            {weddingConfig.couple.bride.fullName}
          </h1>
          <span className="block font-display italic text-2xl sm:text-3xl text-[#B69A62] my-1.5">
            &amp;
          </span>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-[#49382E] tracking-wide leading-tight">
            {weddingConfig.couple.groom.fullName}
          </h1>
        </motion.div>

        <GoldDivider className="my-5" />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="max-w-xl text-sm sm:text-base text-[#6E584B] leading-relaxed"
        >
          {weddingConfig.families.heroSubtext}
        </motion.p>

        {/* Both Confirmed Dates Clearly Displayed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl"
        >
          <div className="cream-card rounded-xl px-5 py-4 flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8E733E] font-medium">
              <CalendarHeart className="w-4 h-4 text-[#B69A62]" />
              <span>Wedding Dinner</span>
            </div>
            <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#49382E] tracking-wide">
              {weddingConfig.dates.celebrationDateDisplay}
            </p>
            <span className="text-[11px] text-[#879078] font-medium tracking-wide mt-0.5">
              (Night)
            </span>
          </div>

          <div className="cream-card rounded-xl px-5 py-4 flex flex-col items-center border-[#B69A62]/60">
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8E733E] font-medium">
              <Sparkles className="w-4 h-4 text-[#B69A62]" />
              <span>Wedding Muhurtham</span>
            </div>
            <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#49382E] tracking-wide">
              {weddingConfig.dates.muhurthamDateDisplay} | {weddingConfig.dates.muhurthamTimeDisplay}
            </p>
            <span className="text-[11px] text-[#879078] font-medium tracking-wide mt-0.5">
              ({weddingConfig.dates.muhurthamNote})
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#families"
        aria-label="Scroll to family blessings"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mt-6 inline-flex flex-col items-center gap-1 text-[#8E733E] hover:text-[#49382E] transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}

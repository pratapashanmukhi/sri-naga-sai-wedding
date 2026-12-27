import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MangoLeafToran, LordGaneshaMotif } from '../components/IndianMotifs';
import FloatingPetals from '../animations/FloatingPetals';

export default function OpeningInvitation({ onOpen, onStartMusic }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    if (onStartMusic) {
      onStartMusic();
    }
    setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between paper-texture overflow-y-auto px-4 py-6 sm:py-8"
    >
      {/* Decorative Mango Leaf Toran & Jasmine Garlands */}
      <div className="w-full max-w-5xl mx-auto pointer-events-none">
        <MangoLeafToran />
      </div>

      {/* Subtle Floating Petals */}
      <FloatingPetals count={6} />

      {/* Outer Temple-Inspired Border Frame */}
      <div className="relative z-10 w-full max-w-2xl mx-auto my-auto py-8 px-5 sm:px-10 temple-frame bg-[#FFFDF8]/75 backdrop-blur-sm rounded-sm shadow-[0_24px_60px_-20px_rgba(73,56,46,0.16)]">
        {/* Corner Gold Ornaments */}
        <span className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#B69A62]" />
        <span className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#B69A62]" />
        <span className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#B69A62]" />
        <span className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#B69A62]" />

        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <LordGaneshaMotif className="w-16 h-16 mx-auto mb-1" />
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B69A62] font-medium mb-2">
              Sri Ganeshaya Namah
            </p>
            <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#8E733E] font-medium">
              {weddingConfig.families.combinedTitle}
            </p>
            <p className="mt-1.5 text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#6E584B]">
              {weddingConfig.families.openingSubtitle}
            </p>
          </motion.div>

          {/* Couple Names Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="mt-5 mb-6"
          >
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#49382E] tracking-wide leading-tight">
              {weddingConfig.couple.bride.fullName}
            </h1>
            <span className="block font-display italic text-xl sm:text-2xl text-[#B69A62] my-1">
              &amp;
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#49382E] tracking-wide leading-tight">
              {weddingConfig.couple.groom.fullName}
            </h1>
          </motion.div>

          {/* Animated Traditional Invitation Envelope */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            onClick={handleOpenInvitation}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenInvitation();
              }
            }}
            aria-label="Click to open the wedding invitation envelope"
            className="relative w-64 sm:w-72 h-44 mx-auto cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A62] rounded-md"
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 bg-[#E9DCC8] border border-[#B69A62]/70 rounded-md shadow-md overflow-hidden">
              {/* Rising Inner Card */}
              <motion.div
                animate={isOpening ? { y: -56, opacity: 1 } : { y: 6, opacity: 0.92 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="absolute inset-x-3 top-3 bottom-3 bg-[#FFFDF8] border border-[#D4BE8D] rounded-sm flex flex-col items-center justify-center p-3 shadow-sm"
              >
                <p className="font-display text-xs tracking-[0.2em] uppercase text-[#8E733E]">
                  Save the Dates
                </p>
                <p className="font-display text-sm sm:text-base text-[#49382E] font-semibold mt-1">
                  20 &amp; 21 Feb 2027
                </p>
                <p className="text-[11px] text-[#6E584B] mt-0.5">
                  Aahwan Convention, Vijayawada
                </p>
              </motion.div>

              {/* Envelope Side & Bottom Flaps */}
              <svg
                viewBox="0 0 288 176"
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
              >
                <polygon points="0,0 144,96 0,176" fill="#EFE4D2" stroke="#B69A62" strokeOpacity="0.45" />
                <polygon points="288,0 144,96 288,176" fill="#EFE4D2" stroke="#B69A62" strokeOpacity="0.45" />
                <polygon points="0,176 144,86 288,176" fill="#E9DCC8" stroke="#B69A62" strokeOpacity="0.6" />
              </svg>
            </div>

            {/* Envelope Top Flap (Opens on click) */}
            <motion.div
              animate={isOpening ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className="absolute inset-x-0 top-0 h-24 pointer-events-none"
            >
              <svg viewBox="0 0 288 96" className="w-full h-full drop-shadow-sm" preserveAspectRatio="none">
                <polygon
                  points="0,0 288,0 144,92"
                  fill="#F3E8D6"
                  stroke="#B69A62"
                  strokeWidth="1.4"
                />
              </svg>
            </motion.div>

            {/* Gold Wax / Lotus Seal */}
            <AnimatePresence>
              {!isOpening && (
                <motion.div
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-[#D4BE8D] to-[#9E8149] border-2 border-[#FFFDF8] shadow-md flex items-center justify-center group-hover:scale-105 transition-transform"
                >
                  <Sparkles className="w-5 h-5 text-[#FFFDF8]" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenInvitation}
            className="mt-7 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#49382E] text-[#FFFDF8] text-xs sm:text-sm tracking-[0.18em] uppercase font-medium border border-[#B69A62]/70 shadow-[0_10px_25px_-8px_rgba(73,56,46,0.45)] hover:bg-[#5B473B] transition-colors cursor-pointer"
          >
            <span>OPEN YOUR INVITATION</span>
          </motion.button>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#6E584B]/85">
            <Volume2 className="w-3.5 h-3.5 text-[#B69A62]" />
            <span>Includes optional soft instrumental music</span>
          </p>
        </div>
      </div>

      {/* Bottom Subtle Attribution */}
      <p className="relative z-10 text-[11px] tracking-[0.2em] uppercase text-[#8E733E]/80 mt-4">
        {weddingConfig.projectTitle}
      </p>
    </motion.div>
  );
}

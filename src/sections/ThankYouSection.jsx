import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import SpectaclesCoupleScene from '../components/SpectaclesCoupleScene';
import { MangoLeafToran, GoldDivider } from '../components/IndianMotifs';
import FloatingPetals from '../animations/FloatingPetals';

export default function ThankYouSection() {
  return (
    <footer className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF8] border-t border-[#E9DCC8] overflow-hidden">
      <div className="w-full max-w-5xl mx-auto pointer-events-none -mt-12 mb-6">
        <MangoLeafToran />
      </div>

      <FloatingPetals count={8} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <SpectaclesCoupleScene variant="thankyou" showNames={false} />

          <GoldDivider className="my-6" />

          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-medium text-[#49382E] leading-snug">
            &ldquo;{weddingConfig.families.closingMessage}&rdquo;
          </p>

          <div className="mt-8 space-y-2">
            <p className="text-xs tracking-[0.26em] uppercase text-[#8E733E] font-semibold">
              WITH LOVE,
            </p>
            <p className="text-sm sm:text-base tracking-[0.2em] uppercase text-[#49382E] font-medium">
              {weddingConfig.families.combinedTitle}
            </p>
          </div>

          <div className="mt-6">
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E]">
              {weddingConfig.couple.bride.fullName}
            </p>
            <span className="font-display italic text-xl text-[#B69A62] mx-2">&amp;</span>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E]">
              {weddingConfig.couple.groom.fullName}
            </p>
          </div>

          <p className="mt-10 text-[11px] tracking-[0.2em] uppercase text-[#879078]">
            {weddingConfig.projectTitle} · 20 &amp; 21 February 2027 · Aahwan Convention
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

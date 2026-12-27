import React from 'react';
import { motion } from 'framer-motion';
import { JasmineFloralArch } from './IndianMotifs';
import FloatingPetals from '../animations/FloatingPetals';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Displays the custom Studio Ghibli-style couple portrait with
 * cinematic Framer Motion entrance, gentle floating motion,
 * jasmine floral arch framing, and floating petals.
 */
export default function SpectaclesCoupleScene({
  variant = 'hero', // 'hero' | 'sitting' | 'thankyou'
  showNames = true,
  playChoreography = true,
}) {
  if (variant === 'sitting') {
    return (
      <div className="relative flex flex-col items-center justify-center py-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-44 sm:w-52 rounded-t-full rounded-b-2xl overflow-hidden border-2 border-[#B69A62]/60 bg-[#FFFDF8] p-1.5 shadow-[0_14px_34px_-12px_rgba(73,56,46,0.22)]"
        >
          <motion.img
            src={weddingConfig.couple.image}
            alt="Ghibli-style wedding portrait of Sri Naga Sai Pratapa and Sarat Chandra Karthik Bhamidipati"
            className="w-full h-auto object-cover rounded-t-full rounded-b-xl"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <div className="h-[2px] w-44 rounded-full bg-gradient-to-r from-transparent via-[#B69A62]/60 to-transparent mt-3" />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-lg mx-auto">
      <div className="relative w-full flex items-center justify-center pt-8 pb-2">
        {/* Decorative Jasmine Floral Arch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="absolute inset-x-0 -top-2 flex justify-center pointer-events-none z-20"
        >
          <JasmineFloralArch className="w-full max-w-[360px] sm:max-w-[420px] h-auto" />
        </motion.div>

        <FloatingPetals count={6} className="z-30" />

        {/* Ghibli-Style Couple Portrait */}
        <motion.div
          initial={playChoreography ? { opacity: 0, y: 24, scale: 0.92 } : { opacity: 1, y: 0, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="relative z-10 mt-10 sm:mt-12 w-64 sm:w-76 md:w-80 rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#B69A62]/70 bg-[#FFFDF8] p-2 shadow-[0_22px_50px_-16px_rgba(73,56,46,0.24)]"
        >
          <div className="relative rounded-t-full rounded-b-2xl overflow-hidden border border-[#D4BE8D]/60">
            <motion.img
              src={weddingConfig.couple.image}
              alt="Ghibli-style wedding portrait of Sri Naga Sai Pratapa and Sarat Chandra Karthik Bhamidipati"
              className="w-full h-auto object-cover"
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle Ground Line */}
      <div className="h-[1px] w-64 sm:w-80 bg-gradient-to-r from-transparent via-[#B69A62]/60 to-transparent mt-3" />

      {showNames && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-4 text-center"
        >
          <p className="font-display text-lg sm:text-xl tracking-wide text-[#49382E] font-medium">
            {weddingConfig.couple.bride.shortName}{' '}
            <span className="text-[#B69A62] italic">&amp;</span>{' '}
            {weddingConfig.couple.groom.shortName}
          </p>
        </motion.div>
      )}
    </div>
  );
}

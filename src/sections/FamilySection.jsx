import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { LotusMotif, GoldDivider } from '../components/IndianMotifs';

export default function FamilySection() {
  const {
    brideParents,
    groomParents,
    brideSister,
    groomSister,
    brideFamilyTitle,
    groomFamilyTitle,
  } = weddingConfig.families;

  return (
    <section
      id="families"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#FFFDF8] border-y border-[#E9DCC8] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <LotusMotif className="w-12 h-8 mx-auto mb-3" />
          <p className="text-xs tracking-[0.26em] uppercase text-[#8E733E] font-medium mb-2">
            Family Blessings
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#49382E]">
            With the Blessings of Our Families
          </h2>
          <GoldDivider className="my-6" />
        </motion.div>

        {/* Open, Symmetrical Editorial Layout (No Boxy Frames) */}
        <div className="relative mt-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 md:gap-8">
          {/* Bride's Parents */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col items-center px-4"
          >
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8E733E] font-semibold">
              {brideFamilyTitle}
            </p>
            <div className="mt-3 space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E] leading-snug">
                {brideParents.father}
              </p>
              <span className="block font-display italic text-lg text-[#B69A62]">
                &amp;
              </span>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E] leading-snug">
                {brideParents.mother}
              </p>
            </div>
            <p className="mt-3 text-xs tracking-wide text-[#6E584B]">
              Parents of {weddingConfig.couple.bride.fullName}
            </p>
            {brideSister && (
              <p className="mt-2 text-xs text-[#8E733E]">
                Sister: <span className="font-medium text-[#49382E]">{brideSister}</span>
              </p>
            )}
          </motion.div>

          {/* Center Vertical Gold Hairline & Emblem */}
          <div className="flex md:flex-col items-center justify-center gap-3 py-2">
            <div className="h-[1px] w-16 md:h-20 md:w-[1px] bg-gradient-to-r md:bg-gradient-to-b from-transparent via-[#B69A62]/60 to-transparent" />
            <div className="w-11 h-11 rounded-full border border-[#B69A62]/50 bg-[#FAF6EF] flex items-center justify-center">
              <span className="font-display italic text-xl text-[#B69A62]">&amp;</span>
            </div>
            <div className="h-[1px] w-16 md:h-20 md:w-[1px] bg-gradient-to-r md:bg-gradient-to-b from-transparent via-[#B69A62]/60 to-transparent" />
          </div>

          {/* Groom's Parents */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col items-center px-4"
          >
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8E733E] font-semibold">
              {groomFamilyTitle}
            </p>
            <div className="mt-3 space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E] leading-snug">
                {groomParents.father}
              </p>
              <span className="block font-display italic text-lg text-[#B69A62]">
                &amp;
              </span>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E] leading-snug">
                {groomParents.mother}
              </p>
            </div>
            <p className="mt-3 text-xs tracking-wide text-[#6E584B]">
              Parents of {weddingConfig.couple.groom.fullName}
            </p>
            {groomSister && (
              <p className="mt-2 text-xs text-[#8E733E]">
                Sister: <span className="font-medium text-[#49382E]">{groomSister}</span>
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

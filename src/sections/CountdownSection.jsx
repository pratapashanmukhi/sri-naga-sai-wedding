import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import SpectaclesCoupleScene from '../components/SpectaclesCoupleScene';
import { GoldDivider } from '../components/IndianMotifs';

function calculateTimeLeft(targetISO) {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  if (diff === 0) {
    return {
      isComplete: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    isComplete: false,
    days,
    hours,
    minutes,
    seconds,
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(weddingConfig.dates.countdownTargetISO)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.dates.countdownTargetISO));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF8] border-y border-[#E9DCC8]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#8E733E] font-medium mb-2">
            Counting Down to the Sacred Muhurtham
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#49382E]">
            21 February 2027 · 12:25 AM IST
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="cream-card rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Animated Spectacles Couple Sitting Together */}
          <div className="flex flex-col items-center">
            <SpectaclesCoupleScene variant="sitting" showNames={false} />
            <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#8E733E]">
              Waiting for Forever
            </p>
          </div>

          {/* Live Countdown Display */}
          <div className="flex-1 w-full">
            {timeLeft.isComplete ? (
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-8 px-4 text-center rounded-xl bg-[#FAF6EF] border border-[#B69A62]/50"
              >
                <p className="font-display text-2xl sm:text-4xl font-semibold text-[#B69A62] tracking-wide">
                  {weddingConfig.dates.countdownCompleteText}
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-[#FAF6EF] border border-[#B69A62]/35 py-5 px-3 text-center shadow-sm"
                  >
                    <motion.span
                      key={unit.value}
                      initial={{ opacity: 0.7, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="block font-display text-4xl sm:text-5xl font-semibold text-[#B69A62] tabular-nums"
                    >
                      {unit.value}
                    </motion.span>
                    <span className="mt-1.5 block text-[11px] tracking-[0.22em] uppercase text-[#49382E] font-medium">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-4 text-center lg:text-left text-xs text-[#6E584B]">
              Timezone: {weddingConfig.dates.countdownTimezone} (IST) · Muhurtham on 21 February 2027 at 12:25 AM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

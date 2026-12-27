import React from 'react';
import { motion } from 'framer-motion';

const PETALS = [
  { id: 1, left: '6%', delay: 0, duration: 11, size: 11, color: '#FFFDF8', sway: 28 },
  { id: 2, left: '16%', delay: 2.5, duration: 13, size: 9, color: '#E9DCC8', sway: -22 },
  { id: 3, left: '28%', delay: 1.2, duration: 10, size: 12, color: '#FFFDF8', sway: 32 },
  { id: 4, left: '42%', delay: 4.1, duration: 14, size: 10, color: '#F5E7D3', sway: -26 },
  { id: 5, left: '58%', delay: 0.8, duration: 12, size: 11, color: '#FFFDF8', sway: 24 },
  { id: 6, left: '72%', delay: 3.3, duration: 11, size: 9, color: '#E9DCC8', sway: -30 },
  { id: 7, left: '84%', delay: 1.9, duration: 13, size: 12, color: '#FFFDF8', sway: 20 },
  { id: 8, left: '93%', delay: 5.0, duration: 12, size: 10, color: '#F5E7D3', sway: -24 },
];

export default function FloatingPetals({ count = 8, className = '' }) {
  const activePetals = PETALS.slice(0, count);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {activePetals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-8%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0%', '108%'],
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4, 0],
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: petal.left, top: '-5%' }}
          className="absolute"
        >
          <svg
            width={petal.size * 1.4}
            height={petal.size * 1.4}
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 2 C14 5 17 11 10 18 C3 11 6 5 10 2 Z"
              fill={petal.color}
              stroke="#D4BE8D"
              strokeWidth="0.7"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

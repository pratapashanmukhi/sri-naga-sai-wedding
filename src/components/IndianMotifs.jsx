import React from 'react';
import { motion } from 'framer-motion';

/**
 * Traditional Mango Leaf Toran & Jasmine Garland Header
 */
export function MangoLeafToran({ className = '' }) {
  const leafCount = 13;
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-h-24"
        preserveAspectRatio="xMidYMin slice"
      >
        {/* Gold Top Cord */}
        <path
          d="M0 14 Q 300 32 600 14 Q 900 32 1200 14"
          stroke="#B69A62"
          strokeWidth="2.5"
          fill="none"
        />
        {/* Marigold & Jasmine Beads along cord */}
        {Array.from({ length: leafCount }).map((_, idx) => {
          const x = 60 + idx * 90;
          const yOffset = Math.sin((idx / (leafCount - 1)) * Math.PI) * 8;
          return (
            <g key={idx} transform={`translate(${x}, ${16 + yOffset})`}>
              {/* Mango Leaf */}
              <path
                d="M0 4 C-14 26 -11 54 0 70 C11 54 14 26 0 4 Z"
                fill="#879078"
                stroke="#6D775E"
                strokeWidth="1"
              />
              {/* Leaf Midrib */}
              <path d="M0 8 L0 64" stroke="#C5CEB8" strokeWidth="1" opacity="0.8" />
              {/* Jasmine Flower Bud Cluster */}
              <circle cx="0" cy="4" r="7" fill="#FFFDF8" stroke="#D4BE8D" strokeWidth="1.2" />
              <circle cx="0" cy="4" r="2.8" fill="#B69A62" />
              {/* Small Hanging Jasmine Strand between leaves */}
              {idx < leafCount - 1 && (
                <g transform="translate(45, 4)">
                  <line x1="0" y1="0" x2="0" y2="34" stroke="#D4BE8D" strokeWidth="1" strokeDasharray="2 3" />
                  <circle cx="0" cy="14" r="4" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="1" />
                  <circle cx="0" cy="26" r="4.5" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="1" />
                  <circle cx="0" cy="37" r="3" fill="#B69A62" />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Delicate Lotus Illustration
 */
export function LotusMotif({ className = 'w-14 h-10', color = '#B69A62' }) {
  return (
    <svg
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center Petal */}
      <path
        d="M40 6 C34 18 34 30 40 38 C46 30 46 18 40 6 Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.4"
      />
      {/* Inner Left & Right Petals */}
      <path
        d="M40 38 C30 34 24 24 23 13 C31 16 36 25 40 38 Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.3"
      />
      <path
        d="M40 38 C50 34 56 24 57 13 C49 16 44 25 40 38 Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.3"
      />
      {/* Outer Petals */}
      <path
        d="M40 39 C27 39 17 34 12 24 C21 25 31 30 40 39 Z"
        fill="#879078"
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M40 39 C53 39 63 34 68 24 C59 25 49 30 40 39 Z"
        fill="#879078"
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.2"
      />
      {/* Base */}
      <path d="M22 43 H58" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <circle cx="40" cy="43" r="2" fill={color} />
    </svg>
  );
}

/**
 * Brass Traditional South Indian Lamp (Vilakku / Diya) with gentle animated flame
 */
export function BrassLamp({ className = 'w-12 h-20' }) {
  return (
    <svg
      viewBox="0 0 64 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle Glow */}
      <motion.circle
        cx="32"
        cy="20"
        r="14"
        fill="#E5B95C"
        opacity="0.18"
        animate={{ scale: [1, 1.18, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Flame */}
      <motion.path
        d="M32 8 C28 16 28 24 32 27 C36 24 36 16 32 8 Z"
        fill="#E2A43B"
        animate={{ scaleY: [1, 1.08, 0.96, 1], scaleX: [1, 0.95, 1.04, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 27px' }}
      />
      <path d="M32 14 C30 19 30 23 32 25 C34 23 34 19 32 14 Z" fill="#FFFDF8" opacity="0.85" />
      {/* Oil Bowl */}
      <path
        d="M16 32 C18 40 24 44 32 44 C40 44 46 40 48 32 Z"
        fill="#B69A62"
        stroke="#8E733E"
        strokeWidth="1.2"
      />
      <ellipse cx="32" cy="32" rx="16" ry="3.5" fill="#D4BE8D" stroke="#8E733E" strokeWidth="1" />
      {/* Kalash Top Finial */}
      <path d="M32 26 L29 31 H35 L32 26 Z" fill="#B69A62" />
      {/* Stem */}
      <path
        d="M29 44 L27 78 H37 L35 44 Z"
        fill="#B69A62"
        stroke="#8E733E"
        strokeWidth="1.2"
      />
      <ellipse cx="32" cy="58" rx="6.5" ry="2.5" fill="#D4BE8D" stroke="#8E733E" strokeWidth="1" />
      <ellipse cx="32" cy="70" rx="5.5" ry="2.2" fill="#D4BE8D" stroke="#8E733E" strokeWidth="1" />
      {/* Base */}
      <path
        d="M18 92 C20 82 26 78 32 78 C38 78 44 82 46 92 Z"
        fill="#B69A62"
        stroke="#8E733E"
        strokeWidth="1.2"
      />
      <rect x="14" y="92" width="36" height="5" rx="2.5" fill="#8E733E" />
    </svg>
  );
}

/**
 * Jasmine Floral Arch Backdrop for the Couple
 */
export function JasmineFloralArch({ className = '' }) {
  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Gold Temple Arch */}
      <path
        d="M40 310 V175 C40 72 125 22 230 22 C335 22 420 72 420 175 V310"
        stroke="#B69A62"
        strokeWidth="2.5"
        strokeDasharray="6 4"
        opacity="0.7"
      />
      <path
        d="M56 310 V178 C56 86 135 38 230 38 C325 38 404 86 404 178 V310"
        stroke="#D4BE8D"
        strokeWidth="1.5"
        opacity="0.85"
      />

      {/* Sage Foliage Leaves along Arch */}
      {[
        { x: 66, y: 150, r: -45 },
        { x: 92, y: 100, r: -30 },
        { x: 138, y: 58, r: -18 },
        { x: 192, y: 36, r: -8 },
        { x: 268, y: 36, r: 8 },
        { x: 322, y: 58, r: 18 },
        { x: 368, y: 100, r: 30 },
        { x: 394, y: 150, r: 45 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
          <ellipse cx="0" cy="0" rx="14" ry="6" fill="#879078" opacity="0.65" />
          <ellipse cx="-10" cy="6" rx="10" ry="4.5" fill="#A4AC96" opacity="0.6" />
        </g>
      ))}

      {/* Jasmine Flower Clusters along the Arch */}
      {[
        { x: 56, y: 175 },
        { x: 76, y: 124 },
        { x: 112, y: 78 },
        { x: 162, y: 46 },
        { x: 230, y: 34 },
        { x: 298, y: 46 },
        { x: 348, y: 78 },
        { x: 384, y: 124 },
        { x: 404, y: 175 },
      ].map((pos, idx) => (
        <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
          <circle cx="-6" cy="2" r="6" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="1" />
          <circle cx="6" cy="2" r="6" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="1" />
          <circle cx="0" cy="-5" r="6.5" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="1" />
          <circle cx="0" cy="1" r="3" fill="#D4BE8D" />
        </g>
      ))}

      {/* Hanging Jasmine Garlands from Top Center */}
      {[95, 135, 325, 365].map((x, idx) => {
        const len = idx === 1 || idx === 2 ? 52 : 68;
        return (
          <g key={x} transform={`translate(${x}, ${idx === 1 || idx === 2 ? 62 : 95})`}>
            <line x1="0" y1="0" x2="0" y2={len} stroke="#D4BE8D" strokeWidth="1" />
            <circle cx="0" cy={len * 0.3} r="3.5" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="0.8" />
            <circle cx="0" cy={len * 0.6} r="4" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="0.8" />
            <circle cx="0" cy={len * 0.9} r="3" fill="#B69A62" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Delicate Lord Ganesha Illustration in Antique Gold
 */
export function LordGaneshaMotif({ className = 'w-16 h-16', color = '#B69A62' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Auspicious Lord Ganesha motif"
    >
      {/* Subtle Halo */}
      <circle cx="50" cy="48" r="40" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />
      <circle cx="50" cy="48" r="34" fill={color} fillOpacity="0.06" />

      {/* Crown (Mukut) */}
      <path
        d="M40 28 L44 18 L50 13 L56 18 L60 28 Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="11" r="2" fill={color} />

      {/* Ears */}
      <path
        d="M36 32 C24 30 20 42 26 52 C29 56 34 55 37 50"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M64 32 C76 30 80 42 74 52 C71 56 66 55 63 50"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Head & Forehead */}
      <path
        d="M37 32 C37 25 63 25 63 32 C64 42 60 50 54 53"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M37 32 C36 42 40 50 46 53"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Tilak */}
      <path d="M47.5 29 V34 M50 28 V35 M52.5 29 V34" stroke="#9C4146" strokeWidth="1.3" strokeLinecap="round" />

      {/* Eyes */}
      <path d="M41 39 Q43.5 37.5 46 39" stroke="#49382E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M54 39 Q56.5 37.5 59 39" stroke="#49382E" strokeWidth="1.4" strokeLinecap="round" />

      {/* Curved Trunk (leftward curl) */}
      <path
        d="M48 43 C48 53 45 60 39 60 C35 60 34 56 37 54"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Seated Body & Blessing Arms */}
      <path
        d="M36 56 C30 64 32 76 50 76 C68 76 70 64 64 56"
        fill={color}
        fillOpacity="0.12"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Lotus Pedestal */}
      <path
        d="M28 80 Q50 86 72 80"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M34 83 Q50 89 66 83"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Gold Temple Divider
 */
export function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-6 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#B69A62]/70" />
      <LotusMotif className="w-10 h-7" />
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#B69A62]/70" />
    </div>
  );
}

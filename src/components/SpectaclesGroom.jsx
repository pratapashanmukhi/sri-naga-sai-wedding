import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Animated Spectacles Groom (Sarat Chandra Karthik Bhamidipati)
 * Consistent character design used across Hero, Story, Countdown, and Thank-You sections.
 */
export default function SpectaclesGroom({
  className = 'w-36 h-60',
  pose = 'standing', // 'standing' | 'walking' | 'offeringHand' | 'sitting'
  facing = 'front', // 'front' | 'left' | 'right'
  isWalking = false,
}) {
  const headShiftX = facing === 'left' ? -3 : facing === 'right' ? 3 : 0;

  return (
    <motion.svg
      viewBox="0 0 180 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={
        isWalking
          ? { y: [0, -4, 0, -4, 0] }
          : { y: [0, -2, 0] }
      }
      transition={{
        duration: isWalking ? 0.9 : 3.6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.25,
      }}
      role="img"
      aria-label="Illustrated South Indian groom wearing spectacles and traditional cream gold-bordered attire"
    >
      {/* Ground Shadow */}
      <ellipse cx="90" cy="284" rx="44" ry="8" fill="#49382E" opacity="0.1" />

      {/* Traditional Ivory/Cream Veshti (Dhoti) with Gold Temple Border */}
      {pose === 'sitting' ? (
        <g>
          <path
            d="M54 178 C44 206 42 242 50 266 L132 266 C140 242 136 206 126 178 Z"
            fill="#FFFDF8"
            stroke="#D4BE8D"
            strokeWidth="1.5"
          />
          <path
            d="M49 252 Q90 262 133 252 L132 266 Q90 274 50 266 Z"
            fill="#B69A62"
          />
          <path d="M50 247 Q90 257 132 247" stroke="#8E733E" strokeWidth="1.4" fill="none" />
        </g>
      ) : (
        <g>
          <path
            d="M60 174 L52 274 C74 280 106 280 128 274 L120 174 Z"
            fill="#FFFDF8"
            stroke="#D4BE8D"
            strokeWidth="1.5"
          />
          {/* Veshti Center Fold */}
          <path d="M90 176 L90 276" stroke="#E9DCC8" strokeWidth="1.5" />
          {/* Gold Zari Border */}
          <path
            d="M53 258 C74 264 106 264 127 258 L128 274 C106 280 74 280 52 274 Z"
            fill="#B69A62"
          />
          <path d="M54 253 C74 259 106 259 126 253" stroke="#8E733E" strokeWidth="1.4" fill="none" />
          {/* Traditional Mojari / Feet */}
          <ellipse cx="75" cy="279" rx="8" ry="3.5" fill="#B69A62" />
          <ellipse cx="105" cy="279" rx="8" ry="3.5" fill="#B69A62" />
        </g>
      )}

      {/* Cream Silk Kurta */}
      <path
        d="M58 122 C58 112 72 108 90 108 C108 108 122 112 122 122 L124 186 C102 192 78 192 56 186 Z"
        fill="#FAF6EF"
        stroke="#D4BE8D"
        strokeWidth="1.5"
      />
      {/* Kurta Collar & Gold Buttons */}
      <path d="M80 109 L90 124 L100 109" stroke="#B69A62" strokeWidth="1.8" fill="none" />
      <line x1="90" y1="124" x2="90" y2="148" stroke="#D4BE8D" strokeWidth="1.5" />
      <circle cx="90" cy="129" r="1.6" fill="#B69A62" />
      <circle cx="90" cy="137" r="1.6" fill="#B69A62" />
      <circle cx="90" cy="145" r="1.6" fill="#B69A62" />

      {/* Traditional Angavastram (Gold-bordered Silk Stole) over Left Shoulder */}
      <path
        d="M66 112 C74 134 86 164 96 196 L114 196 C104 162 92 132 82 110 Z"
        fill="#F3E5D0"
        stroke="#B69A62"
        strokeWidth="1.4"
      />
      <path d="M68 115 C76 137 88 167 98 196" stroke="#B69A62" strokeWidth="2.5" fill="none" />

      {/* Arms */}
      {/* Right Arm (Viewer's Left) */}
      <path
        d="M58 124 C48 140 48 158 54 172"
        stroke="#FAF6EF"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M54 170 L56 177"
        stroke="#E3B396"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {/* Left Arm (Viewer's Right — extends to offer hand to the bride!) */}
      <motion.g
        animate={
          pose === 'offeringHand'
            ? { rotate: -34, x: 4, y: -2 }
            : { rotate: 0, x: 0, y: 0 }
        }
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ transformOrigin: '120px 126px' }}
      >
        <path
          d="M122 124 C132 140 132 158 126 172"
          stroke="#FAF6EF"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M126 170 L124 178"
          stroke="#E3B396"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Neck */}
      <rect x="83" y="96" width="14" height="16" rx="6" fill="#E3B396" />

      {/* Head & Face */}
      <g transform={`translate(${headShiftX}, 0)`}>
        {/* Ears */}
        <ellipse cx="60" cy="72" rx="4" ry="6" fill="#E3B396" />
        <ellipse cx="120" cy="72" rx="4" ry="6" fill="#E3B396" />

        {/* Face */}
        <ellipse cx="90" cy="70" rx="28" ry="30" fill="#ECC3A8" />

        {/* Neatly Styled Dark Hair */}
        <path
          d="M61 65 C60 40 78 32 94 33 C110 34 121 44 119 65 C114 54 106 50 96 49 C86 48 70 51 61 65 Z"
          fill="#2B211D"
        />
        <path
          d="M68 44 C78 36 100 36 110 46"
          stroke="#49382E"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* Subtle Traditional Tilak */}
        <line x1="90" y1="54" x2="90" y2="61" stroke="#9C2A35" strokeWidth="2" strokeLinecap="round" />

        {/* Eyebrows */}
        <path d="M72 64 Q77 61 83 64" stroke="#2B211D" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M97 64 Q103 61 108 64" stroke="#2B211D" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Soft Blush */}
        <ellipse cx="70" cy="79" rx="4.5" ry="2.2" fill="#E3978F" opacity="0.35" />
        <ellipse cx="110" cy="79" rx="4.5" ry="2.2" fill="#E3978F" opacity="0.35" />

        {/* Warm Friendly Eyes */}
        <ellipse cx="77" cy="72" rx="3.4" ry="3.6" fill="#2B211D" />
        <circle cx="78.1" cy="70.8" r="1" fill="#FFFDF8" />
        <ellipse cx="103" cy="72" rx="3.4" ry="3.6" fill="#2B211D" />
        <circle cx="104.1" cy="70.8" r="1" fill="#FFFDF8" />

        {/* Signature Stylish Spectacles (Classic Rectangular-Soft Frame) */}
        <g>
          <rect
            x="67"
            y="64.5"
            width="19.5"
            height="14.5"
            rx="4.5"
            fill="#FFFDF8"
            fillOpacity="0.18"
            stroke="#49382E"
            strokeWidth="2.2"
          />
          <rect
            x="93.5"
            y="64.5"
            width="19.5"
            height="14.5"
            rx="4.5"
            fill="#FFFDF8"
            fillOpacity="0.18"
            stroke="#49382E"
            strokeWidth="2.2"
          />
          {/* Bridge & Temples */}
          <line x1="86.5" y1="70.5" x2="93.5" y2="70.5" stroke="#B69A62" strokeWidth="2.2" />
          <line x1="61.5" y1="69.5" x2="67" y2="70.5" stroke="#B69A62" strokeWidth="1.7" />
          <line x1="113" y1="70.5" x2="118.5" y2="69.5" stroke="#B69A62" strokeWidth="1.7" />
          {/* Subtle Lens Sheen */}
          <line x1="70" y1="68" x2="74" y2="66.5" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <line x1="96.5" y1="68" x2="100.5" y2="66.5" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Nose & Warm Cheerful Smile */}
        <path d="M89.5 75 Q91 78.5 89 80" stroke="#C58B70" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path
          d="M81 85 Q90 92 99 85"
          stroke="#6E3B36"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </motion.svg>
  );
}

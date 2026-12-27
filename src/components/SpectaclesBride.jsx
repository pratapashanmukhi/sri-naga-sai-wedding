import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Animated Spectacles Bride (Sri Naga Sai Pratapa)
 * Consistent character design used across Hero, Story, Countdown, and Thank-You sections.
 */
export default function SpectaclesBride({
  className = 'w-36 h-60',
  pose = 'standing', // 'standing' | 'walking' | 'holdingHand' | 'sitting'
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
      }}
      role="img"
      aria-label="Illustrated South Indian bride wearing spectacles and traditional bridal saree with jasmine flowers"
    >
      {/* Ground Shadow */}
      <ellipse cx="90" cy="284" rx="44" ry="8" fill="#49382E" opacity="0.1" />

      {/* Long Dark Braided Hair behind shoulder with Jasmine Flowers */}
      <g>
        <path
          d="M58 96 C46 130 48 182 54 226 C57 234 64 234 66 225 C64 180 64 134 68 100 Z"
          fill="#2B211D"
        />
        {/* Jasmine Veni (Garland) along braid */}
        {[128, 146, 164, 182, 200].map((y, idx) => (
          <g key={idx} transform={`translate(${54 + (idx % 2) * 2}, ${y})`}>
            <circle cx="0" cy="0" r="5" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="0.9" />
            <circle cx="3" cy="3" r="4" fill="#FFFDF8" stroke="#E9DCC8" strokeWidth="0.9" />
            <circle cx="1" cy="1" r="1.5" fill="#D4BE8D" />
          </g>
        ))}
      </g>

      {/* Saree Lower Drape & Pleats */}
      {pose === 'sitting' ? (
        <g>
          {/* Sitting Saree Drape */}
          <path
            d="M54 178 C42 206 38 242 46 266 L136 266 C142 242 134 206 122 178 Z"
            fill="#F3E5D0"
            stroke="#B69A62"
            strokeWidth="1.5"
          />
          {/* Rich Zari Gold & Crimson Border */}
          <path
            d="M44 252 Q90 264 138 252 L136 266 Q90 276 46 266 Z"
            fill="#9C4146"
          />
          <path
            d="M45 247 Q90 259 137 247 L138 253 Q90 265 44 253 Z"
            fill="#B69A62"
          />
        </g>
      ) : (
        <g>
          {/* Standing/Walking Saree Skirt */}
          <path
            d="M62 162 L44 274 C68 280 112 280 136 274 L118 162 Z"
            fill="#F3E5D0"
            stroke="#B69A62"
            strokeWidth="1.5"
          />
          {/* Saree Pleats */}
          <path d="M78 170 L72 272" stroke="#D4BE8D" strokeWidth="1.2" />
          <path d="M90 170 L90 274" stroke="#D4BE8D" strokeWidth="1.2" />
          <path d="M102 170 L108 272" stroke="#D4BE8D" strokeWidth="1.2" />

          {/* Bottom Temple Zari Border */}
          <path
            d="M46 258 C70 264 110 264 134 258 L136 274 C112 280 68 280 44 274 Z"
            fill="#9C4146"
          />
          <path
            d="M47 253 C70 259 110 259 133 253 L134 259 C110 265 70 265 46 259 Z"
            fill="#B69A62"
          />
          {/* Tiny Gold Feet/Anklets */}
          <ellipse cx="76" cy="279" rx="7" ry="3.5" fill="#E3B396" />
          <ellipse cx="104" cy="279" rx="7" ry="3.5" fill="#E3B396" />
        </g>
      )}

      {/* Blouse & Torso */}
      <path
        d="M64 124 C64 116 74 112 90 112 C106 112 116 116 116 124 L120 164 H60 Z"
        fill="#9C4146"
        stroke="#B69A62"
        strokeWidth="1.3"
      />
      {/* Gold Sleeve Borders */}
      <path d="M60 144 Q64 148 70 144" stroke="#D4BE8D" strokeWidth="2.5" fill="none" />
      <path d="M110 144 Q116 148 120 144" stroke="#D4BE8D" strokeWidth="2.5" fill="none" />

      {/* Saree Pallu draped diagonally across shoulder */}
      <path
        d="M64 120 C76 138 96 158 118 166 L112 182 C88 172 68 150 58 126 Z"
        fill="#F3E5D0"
        stroke="#B69A62"
        strokeWidth="1.4"
      />
      <path
        d="M62 123 C74 141 94 161 116 169"
        stroke="#9C4146"
        strokeWidth="3"
        fill="none"
      />

      {/* Traditional Gold Necklaces (Kasu Mala & Haram) */}
      <path
        d="M74 116 Q90 130 106 116"
        stroke="#D4BE8D"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M70 120 Q90 144 110 120"
        stroke="#B69A62"
        strokeWidth="2.2"
        strokeDasharray="2.5 2.5"
        fill="none"
      />
      <circle cx="90" cy="133" r="3" fill="#B69A62" />

      {/* Arms */}
      {/* Right Arm (Viewer's Left) */}
      <motion.g
        animate={
          pose === 'holdingHand'
            ? { rotate: 18, x: -4 }
            : { rotate: 0, x: 0 }
        }
        transition={{ duration: 0.6 }}
        style={{ transformOrigin: '64px 128px' }}
      >
        <path
          d="M62 126 C52 142 50 158 56 172"
          stroke="#E3B396"
          strokeWidth="8.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Gold Bangles */}
        <path d="M51 161 L58 163" stroke="#B69A62" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 165 L59 167" stroke="#D4BE8D" strokeWidth="2.5" strokeLinecap="round" />
      </motion.g>

      {/* Left Arm (Viewer's Right) */}
      <path
        d="M118 126 C128 142 128 158 122 170"
        stroke="#E3B396"
        strokeWidth="8.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Gold Bangles */}
      <path d="M120 160 L127 162" stroke="#B69A62" strokeWidth="3" strokeLinecap="round" />
      <path d="M119 164 L126 166" stroke="#D4BE8D" strokeWidth="2.5" strokeLinecap="round" />

      {/* Neck */}
      <rect x="83" y="100" width="14" height="16" rx="6" fill="#E3B396" />

      {/* Head & Face */}
      <g transform={`translate(${headShiftX}, 0)`}>
        {/* Back Hair Bun / Crown */}
        <circle cx="90" cy="64" r="32" fill="#2B211D" />
        {/* Jasmine Garland Crown on Hair */}
        <path
          d="M60 72 C64 52 116 52 120 72"
          stroke="#FFFDF8"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="1 7"
        />

        {/* Ears & Gold Jhumkas */}
        <ellipse cx="60" cy="76" rx="4" ry="6" fill="#E3B396" />
        <ellipse cx="120" cy="76" rx="4" ry="6" fill="#E3B396" />
        <path d="M58 81 L55 91 H62 L58 81 Z" fill="#B69A62" />
        <path d="M122 81 L118 91 H125 L122 81 Z" fill="#B69A62" />

        {/* Face */}
        <ellipse cx="90" cy="74" rx="28" ry="30" fill="#ECC3A8" />

        {/* Hair Parting & Swept Bangs */}
        <path
          d="M62 68 C64 46 80 42 90 42 C100 42 116 46 118 68 C108 56 96 54 90 58 C84 54 72 56 62 68 Z"
          fill="#2B211D"
        />

        {/* Gold Maang Tikka */}
        <line x1="90" y1="44" x2="90" y2="57" stroke="#B69A62" strokeWidth="1.4" />
        <circle cx="90" cy="59" r="3" fill="#B69A62" stroke="#FFFDF8" strokeWidth="0.6" />

        {/* Maroon Bindi */}
        <circle cx="90" cy="65" r="2.3" fill="#9C2A35" />

        {/* Eyebrows */}
        <path d="M72 67 Q77 64 83 67" stroke="#2B211D" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M97 67 Q103 64 108 67" stroke="#2B211D" strokeWidth="1.6" strokeLinecap="round" fill="none" />

        {/* Soft Blush */}
        <ellipse cx="70" cy="82" rx="5" ry="2.5" fill="#E3978F" opacity="0.45" />
        <ellipse cx="110" cy="82" rx="5" ry="2.5" fill="#E3978F" opacity="0.45" />

        {/* Expressive Eyes */}
        <ellipse cx="77" cy="75" rx="3.5" ry="3.8" fill="#2B211D" />
        <circle cx="78.2" cy="73.6" r="1.1" fill="#FFFDF8" />
        <ellipse cx="103" cy="75" rx="3.5" ry="3.8" fill="#2B211D" />
        <circle cx="104.2" cy="73.6" r="1.1" fill="#FFFDF8" />

        {/* Signature Stylish Spectacles */}
        <g>
          {/* Left & Right Round-Oval Antique Gold Frames */}
          <circle
            cx="77"
            cy="75"
            r="9.5"
            fill="#FFFDF8"
            fillOpacity="0.18"
            stroke="#5D4433"
            strokeWidth="2.1"
          />
          <circle
            cx="103"
            cy="75"
            r="9.5"
            fill="#FFFDF8"
            fillOpacity="0.18"
            stroke="#5D4433"
            strokeWidth="2.1"
          />
          {/* Gold Bridge & Temples */}
          <path d="M86.5 74.5 Q90 72.5 93.5 74.5" stroke="#B69A62" strokeWidth="2" fill="none" />
          <line x1="62" y1="73" x2="67.5" y2="74" stroke="#B69A62" strokeWidth="1.6" />
          <line x1="112.5" y1="74" x2="118" y2="73" stroke="#B69A62" strokeWidth="1.6" />
          {/* Subtle Lens Sheen */}
          <line x1="72" y1="70" x2="76" y2="68" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <line x1="98" y1="70" x2="102" y2="68" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Nose & Warm Smile */}
        <path d="M89.5 78 Q91 81 89 82.5" stroke="#C58B70" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path
          d="M82 88 Q90 95 98 88"
          stroke="#9C4146"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </motion.svg>
  );
}

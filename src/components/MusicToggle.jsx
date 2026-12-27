import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MusicToggle({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      title={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFDF8]/95 backdrop-blur-md border border-[#B69A62]/70 text-[#49382E] shadow-[0_8px_24px_-6px_rgba(73,56,46,0.22)] hover:bg-[#FAF6EF] transition-colors cursor-pointer"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-[#B69A62]" />
          <span className="text-xs font-medium tracking-wider uppercase hidden sm:inline">
            Music On
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-[#879078]" />
          <span className="text-xs font-medium tracking-wider uppercase hidden sm:inline">
            Music Off
          </span>
        </>
      )}
    </motion.button>
  );
}

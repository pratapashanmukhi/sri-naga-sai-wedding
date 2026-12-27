import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider, LotusMotif } from '../components/IndianMotifs';

export default function VenueSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullText = `${weddingConfig.venue.name}, ${weddingConfig.venue.address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="venue"
      className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#FFFDF8] border-y border-[#E9DCC8]"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#8E733E] font-medium mb-2">
            Venue &amp; Directions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#49382E]">
            Join Us for the Celebration
          </h2>
          <GoldDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="temple-frame bg-[#FAF6EF]/75 rounded-2xl p-8 sm:p-12 text-center shadow-[0_14px_40px_-16px_rgba(73,56,46,0.08)]"
        >
          {/* Illustrated Venue Pavilion Icon */}
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#FFFDF8] border border-[#B69A62]/50 flex items-center justify-center shadow-sm">
            <MapPin className="w-7 h-7 text-[#B69A62]" />
          </div>

          <LotusMotif className="w-10 h-6 mx-auto mb-3" />

          <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#49382E] tracking-wide">
            {weddingConfig.venue.name}
          </h3>

          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#6E584B] leading-relaxed">
            {weddingConfig.venue.address}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={weddingConfig.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#49382E] text-[#FFFDF8] text-xs sm:text-sm tracking-[0.15em] uppercase font-medium border border-[#B69A62]/60 hover:bg-[#5B473B] transition-colors shadow-sm"
            >
              <Navigation className="w-4 h-4 text-[#D4BE8D]" />
              <span>Open in Google Maps</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FFFDF8] text-[#49382E] text-xs sm:text-sm tracking-[0.15em] uppercase font-medium border border-[#B69A62]/70 hover:bg-[#E9DCC8]/50 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#879078]" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#B69A62]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

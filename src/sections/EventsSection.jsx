import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { LotusMotif, GoldDivider } from '../components/IndianMotifs';

function MangalsutraMotif({ className = 'w-14 h-12' }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 14 Q40 48 66 14"
        stroke="#B69A62"
        strokeWidth="2.2"
        strokeDasharray="3 2"
        fill="none"
      />
      <circle cx="34" cy="36" r="4.5" fill="#D4BE8D" stroke="#8E733E" strokeWidth="1.2" />
      <circle cx="46" cy="36" r="4.5" fill="#D4BE8D" stroke="#8E733E" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="3.5" fill="#9C4146" stroke="#B69A62" strokeWidth="1" />
    </svg>
  );
}

function EventIllustration({ type }) {
  if (type === 'mangalsutra') {
    return <MangalsutraMotif className="w-16 h-14 mx-auto my-1" />;
  }
  return <LotusMotif className="w-16 h-12 mx-auto my-2" />;
}

export default function EventsSection() {
  return (
    <section id="events" className="relative py-20 sm:py-24 px-4 sm:px-6 paper-texture">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#8E733E] font-medium mb-2">
            Celebrations &amp; Muhurtham
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#49382E]">
            Wedding Events
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-3xl mx-auto">
          {weddingConfig.events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.14 }}
              className={`cream-card rounded-2xl p-7 flex flex-col items-center text-center relative overflow-hidden ${
                event.isHighlighted ? 'border-[#B69A62] ring-1 ring-[#B69A62]/30' : ''
              }`}
            >
              {event.isHighlighted && (
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#B69A62]/15 text-[#8E733E] text-[10px] tracking-[0.16em] uppercase font-semibold">
                  Auspicious Hour
                </span>
              )}

              <div className="h-20 flex items-center justify-center mb-3">
                <EventIllustration type={event.iconType} />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#49382E]">
                {event.title}
              </h3>

              <div className="h-[1px] w-24 bg-[#B69A62]/40 my-4" />

              <div className="w-full space-y-3 text-sm text-[#49382E]">
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B69A62] shrink-0" />
                  <span className="font-medium">{event.date}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 text-[#B69A62] shrink-0" />
                  <span className={event.isPlaceholderTime ? 'text-[#879078] italic' : 'font-medium'}>
                    {event.time}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B69A62] shrink-0" />
                  <span className="font-medium tracking-wide">{event.venue}</span>
                </div>
              </div>

              <p className="mt-5 text-xs sm:text-sm text-[#6E584B] leading-relaxed">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

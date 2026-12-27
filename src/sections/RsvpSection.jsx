import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from '../components/IndianMotifs';

export default function RsvpSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '1',
    attending: 'Yes',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const isConfigured =
    (weddingConfig.rsvp.provider === 'web3forms' && Boolean(weddingConfig.rsvp.web3formsAccessKey)) ||
    (weddingConfig.rsvp.provider === 'formspree' && Boolean(weddingConfig.rsvp.formspreeEndpoint)) ||
    (weddingConfig.rsvp.provider === 'google_forms' && Boolean(weddingConfig.rsvp.googleForms.actionUrl));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name.' });
      return;
    }

    if (!isConfigured) {
      setStatus({
        type: 'error',
        message:
          'RSVP submission endpoint is not configured yet. Please set VITE_RSVP_PROVIDER and its public endpoint/key in your .env file (see README.md).',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const { provider, web3formsAccessKey, formspreeEndpoint, googleForms } = weddingConfig.rsvp;

      if (provider === 'web3forms') {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsAccessKey,
            subject: `Wedding RSVP from ${formData.name}`,
            from_name: formData.name,
            guest_name: formData.name,
            mobile_number: formData.phone || 'Not provided',
            number_of_guests: formData.guests,
            attending: formData.attending,
            message: formData.message || 'No message',
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to submit RSVP.');
        }
      } else if (provider === 'formspree') {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error('Failed to submit RSVP.');
        }
      } else if (provider === 'google_forms') {
        const payload = new URLSearchParams();
        if (googleForms.entries.name) payload.append(googleForms.entries.name, formData.name);
        if (googleForms.entries.phone) payload.append(googleForms.entries.phone, formData.phone);
        if (googleForms.entries.guests) payload.append(googleForms.entries.guests, formData.guests);
        if (googleForms.entries.attending) payload.append(googleForms.entries.attending, formData.attending);
        if (googleForms.entries.message) payload.append(googleForms.entries.message, formData.message);

        await fetch(googleForms.actionUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString(),
        });
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your RSVP has been received with warmth and gratitude.',
      });
      setFormData({
        name: '',
        phone: '',
        guests: '1',
        attending: 'Yes',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit RSVP right now. Please try again shortly.',
      });
    }
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-24 px-4 sm:px-6 paper-texture">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#8E733E] font-medium mb-2">
            RSVP
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#49382E]">
            {weddingConfig.rsvp.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E584B]">
            {weddingConfig.rsvp.subheading}
          </p>
          <GoldDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="cream-card rounded-2xl p-6 sm:p-10"
        >
          {status.type === 'success' ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#879078] mx-auto" />
              <h3 className="font-display text-3xl font-semibold text-[#49382E]">
                With Gratitude
              </h3>
              <p className="text-sm sm:text-base text-[#6E584B] max-w-md mx-auto">
                {status.message}
              </p>
              <button
                type="button"
                onClick={() => setStatus({ type: 'idle', message: '' })}
                className="mt-2 inline-flex items-center px-6 py-2.5 rounded-full border border-[#B69A62] text-xs tracking-[0.16em] uppercase text-[#49382E] hover:bg-[#E9DCC8]/50 transition-colors cursor-pointer"
              >
                Send Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Guest Name */}
              <div>
                <label htmlFor="rsvp-name" className="block text-xs tracking-[0.16em] uppercase text-[#8E733E] font-medium mb-1.5">
                  Guest Name *
                </label>
                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#B69A62]/40 px-4 py-3 text-sm text-[#49382E] placeholder:text-[#6E584B]/50 focus:outline-none focus:border-[#B69A62] focus:ring-1 focus:ring-[#B69A62]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Mobile Number */}
                <div>
                  <label htmlFor="rsvp-phone" className="block text-xs tracking-[0.16em] uppercase text-[#8E733E] font-medium mb-1.5">
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="rsvp-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-[#FAF6EF] border border-[#B69A62]/40 px-4 py-3 text-sm text-[#49382E] placeholder:text-[#6E584B]/50 focus:outline-none focus:border-[#B69A62] focus:ring-1 focus:ring-[#B69A62]"
                  />
                </div>

                {/* Number of Guests */}
                <div>
                  <label htmlFor="rsvp-guests" className="block text-xs tracking-[0.16em] uppercase text-[#8E733E] font-medium mb-1.5">
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-[#FAF6EF] border border-[#B69A62]/40 px-4 py-3 text-sm text-[#49382E] focus:outline-none focus:border-[#B69A62] focus:ring-1 focus:ring-[#B69A62]"
                  >
                    {['1', '2', '3', '4', '5', '6+'].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Will You Attend */}
              <div>
                <span className="block text-xs tracking-[0.16em] uppercase text-[#8E733E] font-medium mb-2">
                  Will You Attend?
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {['Yes', 'No'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, attending: option }))}
                      className={`py-3 px-4 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                        formData.attending === option
                          ? 'bg-[#49382E] text-[#FFFDF8] border-[#49382E]'
                          : 'bg-[#FAF6EF] text-[#49382E] border-[#B69A62]/40 hover:border-[#B69A62]'
                      }`}
                    >
                      {option === 'Yes' ? 'Joyfully Accepts' : 'Regretfully Declines'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Message */}
              <div>
                <label htmlFor="rsvp-message" className="block text-xs tracking-[0.16em] uppercase text-[#8E733E] font-medium mb-1.5">
                  Personal Message / Blessings (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your warm wishes for Sri Naga Sai & Sarat Chandra Karthik..."
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#B69A62]/40 px-4 py-3 text-sm text-[#49382E] placeholder:text-[#6E584B]/50 focus:outline-none focus:border-[#B69A62] focus:ring-1 focus:ring-[#B69A62] resize-none"
                />
              </div>

              {status.type === 'error' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#9C4146]/10 border border-[#9C4146]/30 text-xs sm:text-sm text-[#7E2D32]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#49382E] text-[#FFFDF8] text-xs sm:text-sm tracking-[0.18em] uppercase font-medium border border-[#B69A62]/70 hover:bg-[#5B473B] transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#D4BE8D]" />
                <span>{status.type === 'submitting' ? 'Sending...' : 'Confirm RSVP'}</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `#${id}`);
      }
    }, 180);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF8]/92 backdrop-blur-md border-b border-[#E9DCC8] shadow-sm py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between"
      >
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-semibold text-[#49382E] tracking-wide"
        >
          Sri Naga Sai <span className="text-[#B69A62] italic">&amp;</span> Karthik
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {weddingConfig.navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-xs tracking-[0.2em] uppercase text-[#49382E]/85 hover:text-[#B69A62] transition-colors font-medium"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg text-[#49382E] hover:bg-[#E9DCC8]/50 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Compact Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FFFDF8]/98 backdrop-blur-md border-b border-[#E9DCC8] overflow-hidden"
          >
            <ul className="px-6 py-4 flex flex-col gap-3">
              {weddingConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="block py-2 text-xs tracking-[0.22em] uppercase text-[#49382E] hover:text-[#B69A62] font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

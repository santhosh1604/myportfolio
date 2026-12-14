import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'approach', label: 'My Approach' },
  { id: 'projects', label: 'Projects' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = item.id;
            break;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#101B29]/92 backdrop-blur-md border-b border-[#D1B58A]/20 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)]'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between"
      >
        {/* Left: Personal monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="group inline-flex items-baseline gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1B58A] rounded"
          aria-label="Santhosh — Back to top"
        >
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#F3F0E8] group-hover:text-[#D1B58A] transition-colors">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.22em] text-[#B9B4A8]/80">
            Santhosh
          </span>
        </a>

        {/* Center: Desktop links */}
        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-300 py-1.5 ${
                    isActive
                      ? 'text-[#D1B58A]'
                      : 'text-[#F3F0E8]/80 hover:text-[#F3F0E8]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#D1B58A]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium text-[#101B29] bg-[#D1B58A] hover:bg-[#F3F0E8] transition-colors duration-300 rounded-sm"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D1B58A]/30 text-[#F3F0E8] hover:border-[#D1B58A] rounded-sm transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#101B29]/98 border-b border-[#D1B58A]/20 backdrop-blur-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between py-2 text-sm uppercase tracking-[0.16em] border-b border-[#26394B]/60 ${
                      isActive ? 'text-[#D1B58A]' : 'text-[#F3F0E8]/85'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] font-mono text-[#B9B4A8]">→</span>
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.16em] font-medium text-[#101B29] bg-[#D1B58A] rounded-sm"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

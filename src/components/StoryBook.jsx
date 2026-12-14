import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { PROFILE, STORYBOOK_PAGES } from '../data/profile';

function BookIllustration({ motif }) {
  const stroke = '#101B29';
  const gold = '#B68F54';

  switch (motif) {
    case 'compass':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <circle cx="90" cy="45" r="32" fill="none" stroke={stroke} strokeWidth="1" strokeOpacity="0.28" />
          <circle cx="90" cy="45" r="22" fill="none" stroke={gold} strokeWidth="1.2" />
          <path d="M90 10 L95 40 L90 45 L85 40 Z" fill={stroke} />
          <path d="M90 80 L95 50 L90 45 L85 50 Z" fill={gold} />
          <line x1="50" y1="45" x2="130" y2="45" stroke={stroke} strokeOpacity="0.22" strokeDasharray="3 3" />
        </svg>
      );
    case 'campus':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <line x1="20" y1="74" x2="160" y2="74" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.4" />
          <rect x="42" y="34" width="96" height="40" fill="none" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.65" />
          <polygon points="36,34 90,14 144,34" fill="none" stroke={gold} strokeWidth="1.4" />
          {[60, 80, 100, 120].map((x) => (
            <line key={x} x1={x} y1="38" x2={x} y2="70" stroke={stroke} strokeWidth="1" strokeOpacity="0.35" />
          ))}
          <text x="90" y="29" textAnchor="middle" fontSize="8" fill={stroke} opacity="0.7" fontFamily="monospace">
            8.5
          </text>
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <rect x="35" y="18" width="110" height="54" rx="2" fill="none" stroke={stroke} strokeOpacity="0.28" />
          <path d="M56 38 L46 45 L56 52" fill="none" stroke={gold} strokeWidth="1.8" />
          <path d="M124 38 L134 45 L124 52" fill="none" stroke={gold} strokeWidth="1.8" />
          <line x1="84" y1="54" x2="96" y2="36" stroke={stroke} strokeWidth="1.5" strokeOpacity="0.75" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <rect x="34" y="18" width="44" height="54" fill="none" stroke={stroke} strokeOpacity="0.4" />
          <rect x="102" y="18" width="44" height="54" fill="none" stroke={gold} strokeWidth="1.3" />
          <line x1="78" y1="45" x2="102" y2="45" stroke={stroke} strokeDasharray="3 3" />
          <text x="56" y="48" textAnchor="middle" fontSize="9" fill={stroke} fontFamily="monospace">
            OOP
          </text>
          <text x="124" y="48" textAnchor="middle" fontSize="9" fill={stroke} fontFamily="monospace">
            SQL
          </text>
        </svg>
      );
    case 'diagram':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <path d="M24 58 Q60 20 90 45 T156 32" fill="none" stroke={gold} strokeWidth="1.4" />
          {[
            [24, 58],
            [58, 34],
            [90, 45],
            [124, 52],
            [156, 32],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx === 2 ? 5.5 : 4}
              fill={idx === 2 ? gold : '#F6F3EC'}
              stroke={stroke}
              strokeWidth="1.2"
            />
          ))}
        </svg>
      );
    case 'projects':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <rect x="26" y="24" width="36" height="44" fill="none" stroke={stroke} strokeOpacity="0.45" />
          <rect x="72" y="18" width="36" height="50" fill="none" stroke={gold} strokeWidth="1.4" />
          <rect x="118" y="28" width="36" height="40" fill="none" stroke={stroke} strokeOpacity="0.45" />
          <circle cx="90" cy="43" r="6" fill="none" stroke={stroke} strokeOpacity="0.55" />
        </svg>
      );
    case 'strengths':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <polygon points="90,14 128,45 90,76 52,45" fill="none" stroke={gold} strokeWidth="1.3" />
          <line x1="90" y1="14" x2="90" y2="76" stroke={stroke} strokeOpacity="0.25" />
          <line x1="52" y1="45" x2="128" y2="45" stroke={stroke} strokeOpacity="0.25" />
          <circle cx="90" cy="45" r="4" fill={stroke} />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <line x1="20" y1="62" x2="160" y2="62" stroke={stroke} strokeOpacity="0.4" />
          <path d="M56 62 A34 34 0 0 1 124 62" fill="none" stroke={gold} strokeWidth="1.5" />
          <line x1="90" y1="14" x2="90" y2="24" stroke={gold} strokeWidth="1.3" />
          <line x1="52" y1="26" x2="60" y2="33" stroke={gold} strokeWidth="1.2" />
          <line x1="128" y1="26" x2="120" y2="33" stroke={gold} strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 90" className="w-full h-20" aria-hidden="true">
          <path d="M40 52 C62 28, 78 66, 98 42 C112 26, 126 54, 144 42" fill="none" stroke={gold} strokeWidth="1.5" />
          <line x1="40" y1="68" x2="144" y2="68" stroke={stroke} strokeOpacity="0.25" />
        </svg>
      );
  }
}

function BookPageContent({ pageData }) {
  return (
    <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#101B29]">
      <div>
        {/* Page Header */}
        <div className="flex items-center justify-between border-b border-[#101B29]/12 pb-3 mb-5">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
            {pageData.chapter}
          </span>
          <span className="text-[11px] font-mono text-[#26394B]/75">
            0{pageData.page} / 0{STORYBOOK_PAGES.length}
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101B29] leading-tight">
          {pageData.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm italic font-serif text-[#26394B]">
          {pageData.subtitle}
        </p>

        {/* Subtle editorial illustration */}
        <div className="my-4 py-2 border-y border-[#101B29]/10 bg-[#101B29]/[0.02]">
          <BookIllustration motif={pageData.motif} />
        </div>

        {/* Paragraphs */}
        <div className="space-y-3 text-[13px] sm:text-sm leading-relaxed text-[#26394B]">
          {pageData.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Footer quote */}
      <div className="mt-6 pt-4 border-t border-[#101B29]/12">
        <p className="font-serif italic text-sm text-[#101B29]/85">
          &ldquo;{pageData.quote}&rdquo;
        </p>
      </div>
    </div>
  );
}

function ColophonPage({ onClose, onJumpSection }) {
  return (
    <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#101B29]">
      <div>
        <div className="flex items-center justify-between border-b border-[#101B29]/12 pb-3 mb-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
            Colophon
          </span>
          <span className="text-[11px] font-mono text-[#26394B]/75">Endpaper</span>
        </div>

        <div className="py-4 text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full border border-[#101B29]/25 flex items-center justify-center font-serif text-xl font-semibold">
            {PROFILE.initials}
          </div>
          <h3 className="font-serif text-2xl font-semibold">{PROFILE.name}</h3>
          <p className="text-xs uppercase tracking-[0.18em] text-[#26394B]">
            {PROFILE.identity}
          </p>
        </div>

        <div className="mt-5 p-4 border border-[#101B29]/15 bg-[#101B29]/[0.03] space-y-2 text-xs text-[#26394B]">
          <div className="flex justify-between gap-3">
            <span className="font-mono uppercase text-[10px] tracking-wider">Degree</span>
            <span className="text-right font-medium text-[#101B29]">{PROFILE.education.degree}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="font-mono uppercase text-[10px] tracking-wider">College</span>
            <span className="text-right font-medium text-[#101B29]">{PROFILE.education.college}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="font-mono uppercase text-[10px] tracking-wider">Aggregate</span>
            <span className="text-right font-medium text-[#101B29]">{PROFILE.education.aggregate}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="font-mono uppercase text-[10px] tracking-wider">Location</span>
            <span className="text-right font-medium text-[#101B29]">{PROFILE.location}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => {
            onClose();
            onJumpSection('projects');
          }}
          className="flex-1 py-2.5 px-4 bg-[#101B29] text-[#F3F0E8] hover:bg-[#26394B] text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
        >
          Explore Projects
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onJumpSection('contact');
          }}
          className="flex-1 py-2.5 px-4 border border-[#101B29]/30 text-[#101B29] hover:border-[#101B29] text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
        >
          Get in Touch
        </button>
      </div>
    </div>
  );
}

const pageFlipVariants = {
  enter: (direction) => ({
    opacity: 0,
    rotateY: direction > 0 ? 18 : -18,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    opacity: 0,
    rotateY: direction > 0 ? -18 : 18,
    scale: 0.985,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  }),
};

export default function StoryBook({ isOpen, onClose }) {
  // Desktop spreads: [0..4] (2 pages per spread -> 9 pages + colophon)
  // Mobile pages: [0..8] (1 page per view)
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalSpreads = Math.ceil(STORYBOOK_PAGES.length / 2); // 5 spreads (pages 1-2, 3-4, 5-6, 7-8, 9+colophon)

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          setDirection(1);
          setMobilePageIndex((p) => Math.min(p + 1, STORYBOOK_PAGES.length - 1));
        } else {
          setDirection(1);
          setSpreadIndex((s) => Math.min(s + 1, totalSpreads - 1));
        }
      } else if (e.key === 'ArrowLeft') {
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          setDirection(-1);
          setMobilePageIndex((p) => Math.max(p - 1, 0));
        } else {
          setDirection(-1);
          setSpreadIndex((s) => Math.max(s - 1, 0));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, totalSpreads]);

  const jumpToSection = (id) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const leftPage = STORYBOOK_PAGES[spreadIndex * 2];
  const rightPage = STORYBOOK_PAGES[spreadIndex * 2 + 1] || null;

  const goPrevDesktop = () => {
    if (spreadIndex > 0) {
      setDirection(-1);
      setSpreadIndex((s) => s - 1);
    }
  };

  const goNextDesktop = () => {
    if (spreadIndex < totalSpreads - 1) {
      setDirection(1);
      setSpreadIndex((s) => s + 1);
    }
  };

  const goPrevMobile = () => {
    if (mobilePageIndex > 0) {
      setDirection(-1);
      setMobilePageIndex((p) => p - 1);
    }
  };

  const goNextMobile = () => {
    if (mobilePageIndex < STORYBOOK_PAGES.length - 1) {
      setDirection(1);
      setMobilePageIndex((p) => p + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Beyond the Code Interactive Digital Book"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#070D14]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col"
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between px-2 pb-3 text-[#F3F0E8]">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#D1B58A]" aria-hidden="true" />
                <span className="font-serif text-lg sm:text-xl tracking-wide">
                  Beyond the Code
                </span>
                <span className="hidden sm:inline text-xs font-mono text-[#B9B4A8]">
                  · Use ← / → arrow keys to turn pages
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D1B58A]/35 text-xs uppercase tracking-[0.14em] text-[#F3F0E8] hover:border-[#D1B58A] hover:text-[#D1B58A] rounded-sm transition-colors"
                aria-label="Close digital book"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Book Binding Frame */}
            <div
              className="relative rounded-sm p-2 sm:p-3 bg-[#1A2838] border border-[#D1B58A]/30 shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-y-auto"
              style={{ perspective: '1600px' }}
            >
              {/* Desktop Two-Page Spread */}
              <div className="hidden md:block relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`spread-${spreadIndex}`}
                    custom={direction}
                    variants={pageFlipVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    style={{ transformStyle: 'preserve-3d' }}
                    className="grid grid-cols-2 min-h-[500px] rounded-sm overflow-hidden border border-[#101B29]/25 shadow-inner"
                  >
                    {/* Left Page */}
                    <div className="paper-page-left border-r border-[#101B29]/15 relative">
                      <BookPageContent pageData={leftPage} />
                    </div>

                    {/* Right Page */}
                    <div className="paper-page-right relative">
                      {rightPage ? (
                        <BookPageContent pageData={rightPage} />
                      ) : (
                        <ColophonPage onClose={onClose} onJumpSection={jumpToSection} />
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Center Spine Shadow Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-[#101B29]/15 to-transparent"
                />
              </div>

              {/* Mobile Single-Page View */}
              <div className="md:hidden relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`mobile-${mobilePageIndex}`}
                    custom={direction}
                    variants={pageFlipVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="paper-texture min-h-[430px] rounded-sm border border-[#101B29]/20"
                  >
                    <BookPageContent pageData={STORYBOOK_PAGES[mobilePageIndex]} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Controls — Desktop */}
            <div className="hidden md:flex items-center justify-between pt-3 px-1 text-[#F3F0E8]">
              <button
                type="button"
                onClick={goPrevDesktop}
                disabled={spreadIndex === 0}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#D1B58A]/30 rounded-sm text-xs uppercase tracking-[0.16em] disabled:opacity-35 hover:border-[#D1B58A] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Book spreads">
                {Array.from({ length: totalSpreads }).map((_, idx) => {
                  const firstPage = idx * 2 + 1;
                  const secondPage = idx * 2 + 2 <= STORYBOOK_PAGES.length ? idx * 2 + 2 : null;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setDirection(idx > spreadIndex ? 1 : -1);
                        setSpreadIndex(idx);
                      }}
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-sm border transition-colors ${
                        spreadIndex === idx
                          ? 'bg-[#D1B58A] text-[#101B29] border-[#D1B58A] font-semibold'
                          : 'border-[#D1B58A]/25 text-[#B9B4A8] hover:border-[#D1B58A]/60'
                      }`}
                    >
                      {secondPage ? `${firstPage}–${secondPage}` : `${firstPage}`}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNextDesktop}
                disabled={spreadIndex === totalSpreads - 1}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#D1B58A]/30 rounded-sm text-xs uppercase tracking-[0.16em] disabled:opacity-35 hover:border-[#D1B58A] transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Controls — Mobile */}
            <div className="flex md:hidden items-center justify-between pt-3 px-1 text-[#F3F0E8]">
              <button
                type="button"
                onClick={goPrevMobile}
                disabled={mobilePageIndex === 0}
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#D1B58A]/30 rounded-sm text-xs uppercase tracking-wider disabled:opacity-35"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              <span className="text-xs font-mono text-[#D1B58A]">
                Page {mobilePageIndex + 1} of {STORYBOOK_PAGES.length}
              </span>

              <button
                type="button"
                onClick={goNextMobile}
                disabled={mobilePageIndex === STORYBOOK_PAGES.length - 1}
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#D1B58A]/30 rounded-sm text-xs uppercase tracking-wider disabled:opacity-35"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Terminal } from 'lucide-react';
import { TECHNICAL_ARCHIVE } from '../data/projects';

export default function ProjectGallery() {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollToCard = (idx) => {
    const clamped = Math.max(0, Math.min(idx, TECHNICAL_ARCHIVE.length - 1));
    setActiveIdx(clamped);
    const track = trackRef.current;
    if (!track) return;
    const cardEl = track.children[clamped];
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleMouseDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  const activeItem = TECHNICAL_ARCHIVE[activeIdx];

  return (
    <section
      id="work"
      className="relative bg-[#101B29] text-[#F3F0E8] py-24 sm:py-32 border-t border-[#D1B58A]/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D1B58A]">
              05 · Curated Technical Archive
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FFFFFF]">
              Things I&apos;ve Built.
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#B9B4A8]">
              Focused practice tracks in Java OOP, JDBC, SQL, and Data Structures that underpin my
              larger applications. Drag or use controls to browse.
            </p>
          </motion.div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous archive item"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#D1B58A]/35 text-[#F3F0E8] hover:border-[#D1B58A] hover:text-[#D1B58A] disabled:opacity-35 rounded-sm transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-[#B9B4A8] px-2">
              0{activeIdx + 1} / 0{TECHNICAL_ARCHIVE.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(activeIdx + 1)}
              disabled={activeIdx === TECHNICAL_ARCHIVE.length - 1}
              aria-label="Next archive item"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#D1B58A]/35 text-[#F3F0E8] hover:border-[#D1B58A] hover:text-[#D1B58A] disabled:opacity-35 rounded-sm transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Track */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className={`flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {TECHNICAL_ARCHIVE.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                onClick={() => {
                  if (!dragState.current.moved) {
                    setActiveIdx(idx);
                  }
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToCard(idx);
                  }
                }}
                className={`snap-center shrink-0 w-[85vw] sm:w-[340px] md:w-[360px] rounded-sm border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1B58A] ${
                  isActive
                    ? 'bg-[#26394B]/65 border-[#D1B58A]/75 shadow-[0_20px_48px_rgba(0,0,0,0.4)]'
                    : 'bg-[#142233]/75 border-[#D1B58A]/18 hover:border-[#D1B58A]/45 opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#D1B58A]/15 pb-3 mb-5">
                    <span className="text-xs font-mono text-[#D1B58A]">{item.index}</span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B9B4A8]">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B9B4A8]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D1B58A]/15 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-[#D1B58A]/25 text-[#D1B58A] bg-[#101B29]/75 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Active Archive Focus Panel */}
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 rounded-sm border border-[#D1B58A]/20 bg-[#142233]/80 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#D1B58A]">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Selected Focus · {activeItem.title}</span>
            </div>
            <p className="text-sm text-[#B9B4A8] max-w-xl">{activeItem.summary}</p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:max-w-2xl">
            {activeItem.focusPoints.map((pt, i) => (
              <li
                key={i}
                className="p-3.5 bg-[#101B29] border border-[#D1B58A]/15 rounded-sm text-xs leading-relaxed text-[#F3F0E8]/90"
              >
                <span className="block font-mono text-[10px] text-[#D1B58A] mb-1">
                  0{i + 1}
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

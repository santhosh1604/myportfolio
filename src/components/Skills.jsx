import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS_DATA } from '../data/skills';

const CATEGORY_ICON = {
  Programming: Code2,
  Database: Database,
  Frontend: Globe,
  'Java Technologies': Cpu,
  Tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative bg-[#F3F0E8] text-[#101B29] py-24 sm:py-32 border-t border-[#101B29]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#101B29]/15"
        >
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
              06 · Technical Capabilities
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#101B29]">
              Skills &amp; Toolkit.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#26394B]">
            An honest snapshot of the languages, database systems, and tools I actively use and
            continue to deepen.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] rounded-sm border transition-all duration-200 ${
                  isActive
                    ? 'bg-[#101B29] text-[#F3F0E8] border-[#101B29]'
                    : 'bg-[#FFFFFF]/65 text-[#26394B] border-[#101B29]/18 hover:border-[#101B29]/50 hover:text-[#101B29]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill, idx) => {
            const Icon = CATEGORY_ICON[skill.category] || Code2;
            return (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
                className="bg-[#FFFFFF] border border-[#101B29]/12 hover:border-[#101B29]/35 rounded-sm p-6 flex flex-col justify-between transition-colors shadow-[0_8px_24px_rgba(16,27,41,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-[#26394B]">
                      <Icon className="w-4 h-4 text-[#B68F54]" aria-hidden="true" />
                      <span>{skill.category}</span>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-[#F3F0E8] border border-[#101B29]/12 text-[#101B29] rounded-sm">
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#101B29]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#26394B]">
                    {skill.description}
                  </p>
                </div>

                {/* Honest Proficiency Bar */}
                <div className="mt-5 pt-4 border-t border-[#101B29]/10">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#26394B] mb-1.5">
                    <span>Familiarity</span>
                    <span>{skill.level}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F3F0E8] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.levelPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full bg-[#101B29]"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

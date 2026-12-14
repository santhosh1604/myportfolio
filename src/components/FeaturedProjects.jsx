import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, Layers, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/projects';

function ProjectSchematic({ type, large = false }) {
  const stroke = '#101B29';
  const slate = '#26394B';
  const gold = '#B68F54';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#EAE5D9] border-b border-[#101B29]/10 ${
        large ? 'h-56 sm:h-64 rounded-sm border' : 'h-52'
      }`}
    >
      <svg
        viewBox="0 0 360 200"
        className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        role="img"
        aria-label={`Architectural schematic for ${type}`}
      >
        <defs>
          <pattern id={`grid-${type}-${large ? 'lg' : 'sm'}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={stroke} strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="200" fill={`url(#grid-${type}-${large ? 'lg' : 'sm'})`} />

        {type === 'crud-db' && (
          <g>
            {/* App Window */}
            <rect x="32" y="34" width="136" height="128" rx="3" fill="#F3F0E8" stroke={stroke} strokeOpacity="0.45" />
            <line x1="32" y1="54" x2="168" y2="54" stroke={stroke} strokeOpacity="0.2" />
            <circle cx="44" cy="44" r="2.5" fill={gold} />
            <circle cx="54" cy="44" r="2.5" fill={slate} strokeOpacity="0.5" />
            <rect x="44" y="66" width="112" height="14" fill={stroke} fillOpacity="0.08" />
            <rect x="44" y="88" width="112" height="14" fill={stroke} fillOpacity="0.08" />
            <rect x="44" y="110" width="112" height="14" fill={gold} fillOpacity="0.25" />
            <rect x="44" y="132" width="50" height="16" fill={stroke} />
            <text x="69" y="143" textAnchor="middle" fontSize="8" fill="#F3F0E8" fontFamily="monospace">
              CRUD
            </text>

            {/* JDBC Bridge */}
            <line x1="168" y1="98" x2="224" y2="98" stroke={gold} strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="179" y="84" width="34" height="14" rx="2" fill="#101B29" />
            <text x="196" y="93.5" textAnchor="middle" fontSize="7" fill="#D1B58A" fontFamily="monospace">
              JDBC
            </text>

            {/* MySQL Cylinder */}
            <ellipse cx="274" cy="64" rx="46" ry="12" fill="#F3F0E8" stroke={stroke} strokeWidth="1.3" />
            <path d="M228 64 V134 C228 142 320 142 320 134 V64" fill="#F3F0E8" stroke={stroke} strokeWidth="1.3" />
            <path d="M228 88 C228 96 320 96 320 88" fill="none" stroke={gold} strokeWidth="1.2" />
            <path d="M228 112 C228 120 320 120 320 112" fill="none" stroke={stroke} strokeOpacity="0.35" />
            <text x="274" y="130" textAnchor="middle" fontSize="9" fill={stroke} fontFamily="monospace">
              MySQL
            </text>
          </g>
        )}

        {type === 'library-catalog' && (
          <g>
            {/* Catalog Shelf */}
            <rect x="36" y="34" width="174" height="132" rx="3" fill="#F3F0E8" stroke={stroke} strokeOpacity="0.45" />
            <text x="48" y="52" fontSize="8" fill={slate} fontFamily="monospace">
              CATALOG // BOOKS &amp; RECORDS
            </text>
            <line x1="36" y1="60" x2="210" y2="60" stroke={stroke} strokeOpacity="0.18" />

            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(48, ${72 + row * 28})`}>
                <rect width="150" height="20" fill={row === 1 ? '#101B29' : '#FFFFFF'} stroke={stroke} strokeOpacity="0.2" />
                <circle cx="12" cy="10" r="3" fill={row === 1 ? '#D1B58A' : slate} />
                <line
                  x1="24"
                  y1="10"
                  x2="108"
                  y2="10"
                  stroke={row === 1 ? '#F3F0E8' : stroke}
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
                <rect x="120" y="5" width="22" height="10" rx="1" fill={gold} fillOpacity="0.35" />
              </g>
            ))}

            {/* Index Node */}
            <rect x="234" y="54" width="90" height="92" rx="3" fill="#101B29" />
            <text x="279" y="84" textAnchor="middle" fontSize="9" fill="#D1B58A" fontFamily="monospace">
              OOP + SQL
            </text>
            <line x1="252" y1="98" x2="306" y2="98" stroke="#D1B58A" strokeOpacity="0.35" />
            <text x="279" y="116" textAnchor="middle" fontSize="8" fill="#F3F0E8" fontFamily="monospace">
              SEARCH
            </text>
            <text x="279" y="130" textAnchor="middle" fontSize="8" fill="#B9B4A8" fontFamily="monospace">
              TRACKING
            </text>
          </g>
        )}

        {type === 'voice-payment' && (
          <g>
            {/* Waveform Input */}
            <rect x="28" y="48" width="96" height="104" rx="3" fill="#F3F0E8" stroke={stroke} strokeOpacity="0.4" />
            <text x="76" y="68" textAnchor="middle" fontSize="8" fill={slate} fontFamily="monospace">
              VOICE INPUT
            </text>
            {[38, 50, 62, 74, 86, 98, 110].map((x, idx) => {
              const h = [14, 28, 42, 22, 38, 24, 14][idx];
              return (
                <rect
                  key={x}
                  x={x}
                  y={110 - h / 2}
                  width="4"
                  height={h}
                  rx="2"
                  fill={idx % 2 === 0 ? stroke : gold}
                />
              );
            })}

            {/* Arrow 1 */}
            <line x1="124" y1="100" x2="148" y2="100" stroke={gold} strokeWidth="1.6" />

            {/* Auth Box */}
            <rect x="148" y="58" width="76" height="84" rx="3" fill="#101B29" />
            <circle cx="186" cy="88" r="11" fill="none" stroke="#D1B58A" strokeWidth="1.4" />
            <path d="M181 88 L185 92 L192 84" fill="none" stroke="#D1B58A" strokeWidth="1.6" />
            <text x="186" y="116" textAnchor="middle" fontSize="7.5" fill="#F3F0E8" fontFamily="monospace">
              AUTH + CHECK
            </text>
            <text x="186" y="128" textAnchor="middle" fontSize="7" fill="#B9B4A8" fontFamily="monospace">
              PYTHON
            </text>

            {/* Arrow 2 */}
            <line x1="224" y1="100" x2="246" y2="100" stroke={gold} strokeWidth="1.6" />

            {/* Confirmation */}
            <rect x="246" y="48" width="86" height="104" rx="3" fill="#F3F0E8" stroke={stroke} strokeOpacity="0.4" />
            <text x="289" y="72" textAnchor="middle" fontSize="7.5" fill={slate} fontFamily="monospace">
              CONFIRMATION
            </text>
            <rect x="260" y="86" width="58" height="16" fill={gold} fillOpacity="0.28" />
            <text x="289" y="97" textAnchor="middle" fontSize="7.5" fill={stroke} fontFamily="monospace">
              SIMULATED
            </text>
            <line x1="262" y1="118" x2="316" y2="118" stroke={stroke} strokeOpacity="0.25" />
            <line x1="262" y1="130" x2="300" y2="130" stroke={stroke} strokeOpacity="0.25" />
          </g>
        )}
      </svg>

      {/* Subtle corner plate label */}
      <span className="absolute bottom-2.5 right-3 px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.16em] bg-[#101B29]/85 text-[#D1B58A] rounded-sm">
        System Blueprint
      </span>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070D14]/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F3F0E8] text-[#101B29] rounded-sm border border-[#101B29]/20 shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#F3F0E8]/95 backdrop-blur-sm border-b border-[#101B29]/15">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#26394B]">
                  Project {project.number} · {project.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#101B29]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 border border-[#101B29]/25 hover:border-[#101B29] hover:bg-[#101B29] hover:text-[#F3F0E8] rounded-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Visual Blueprint / Screenshots Section */}
              <div className="space-y-2.5 group">
                <ProjectSchematic type={project.schematicType} large />
                <p className="text-xs text-[#26394B]/85 font-mono">
                  {project.details.screenshotNote}
                </p>
              </div>

              {/* Problem Statement & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#FFFFFF]/70 border border-[#101B29]/12 rounded-sm">
                  <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-[#101B29]">
                    {project.details.problemStatement}
                  </p>
                </div>

                <div className="p-5 bg-[#FFFFFF]/70 border border-[#101B29]/12 rounded-sm">
                  <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-2">
                    Project Objective
                  </h4>
                  <p className="text-sm leading-relaxed text-[#101B29]">
                    {project.details.objective}
                  </p>
                </div>
              </div>

              {/* Features & Technologies */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#101B29]" />
                    <span>Key Features</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#101B29]">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B68F54] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-3">
                    <Layers className="w-4 h-4 text-[#101B29]" />
                    <span>Technologies Used</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider bg-[#101B29] text-[#F3F0E8] rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Architecture */}
              <div className="p-6 bg-[#101B29] text-[#F3F0E8] rounded-sm">
                <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-[#D1B58A] mb-4">
                  System Architecture
                </h4>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.details.architecture.map((layer, idx) => (
                    <li key={idx} className="border border-[#D1B58A]/20 p-3.5 bg-[#142233] rounded-sm text-sm leading-relaxed">
                      <span className="block text-[10px] font-mono text-[#D1B58A] mb-1">
                        0{idx + 1}
                      </span>
                      {layer}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Challenges & Future Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-t border-[#101B29]/15 pt-4">
                  <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-3">
                    <AlertCircle className="w-4 h-4" />
                    <span>Challenges &amp; Learnings</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#26394B]">
                    {project.details.challenges.map((ch, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#101B29] font-semibold">·</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#101B29]/15 pt-4">
                  <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#26394B] mb-3">
                    <Sparkles className="w-4 h-4" />
                    <span>Future Improvements</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#26394B]">
                    {project.details.futureImprovements.map((imp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#101B29] font-semibold">·</span>
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Repository Link Status */}
              <div className="pt-4 border-t border-[#101B29]/15 flex flex-wrap items-center justify-between gap-4">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101B29] text-[#F3F0E8] hover:bg-[#26394B] text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
                  >
                    <span>View Repository on GitHub</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <p className="text-xs font-mono text-[#26394B]">
                    GitHub link pending — add your real repository URL in{' '}
                    <code className="px-1.5 py-0.5 bg-[#101B29]/10 rounded">src/data/projects.js</code>.
                  </p>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 border border-[#101B29]/30 hover:border-[#101B29] text-xs uppercase tracking-[0.16em] rounded-sm transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative bg-[#F3F0E8] text-[#101B29] py-24 sm:py-32 border-t border-[#101B29]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mb-14"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#26394B]">
            04 · Selected Software Builds
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#101B29]">
            Flagship Projects.
          </h2>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#26394B]">
            Some ideas become applications. Some applications become learning experiences.
          </p>
        </motion.div>

        {/* Three Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {FLAGSHIP_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-[#FFFFFF] border border-[#101B29]/15 rounded-sm overflow-hidden shadow-editorial hover:border-[#101B29]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <ProjectSchematic type={project.schematicType} />

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#26394B]/80 mb-3">
                    <span>Project {project.number}</span>
                    <span>{project.technologies[0]}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#101B29] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#26394B]">
                    {project.shortDescription}
                  </p>

                  {/* Concise Feature Preview */}
                  <ul className="mt-4 space-y-1.5 border-t border-[#101B29]/10 pt-4">
                    {project.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#26394B]">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#B68F54] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border border-[#101B29]/15 bg-[#F3F0E8] text-[#101B29] rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#101B29] text-[#F3F0E8] hover:bg-[#26394B] text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-[#101B29]/25 hover:border-[#101B29] text-xs uppercase tracking-[0.14em] rounded-sm transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

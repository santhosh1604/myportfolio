import React from 'react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'My Approach', href: '#approach' },
  { label: 'Projects', href: '#projects' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B131E] text-[#B9B4A8] border-t border-[#D1B58A]/20 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#D1B58A]/12">
          {/* Identity */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-3xl font-semibold text-[#F3F0E8]">
                {PROFILE.initials}
              </span>
              <span className="font-serif text-xl text-[#D1B58A]">{PROFILE.name}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#B9B4A8]">
              Aspiring Java Developer · Building useful, reliable software applications.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.16em] text-[#B9B4A8] hover:text-[#D1B58A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{PROFILE.location}</span>
            {PROFILE.contact.email ? (
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="text-[#D1B58A] hover:underline"
              >
                {PROFILE.contact.email}
              </a>
            ) : (
              <span className="text-[#B9B4A8]/70">Email: [Editable in src/data/profile.js]</span>
            )}
            {PROFILE.contact.github.url && (
              <a
                href={PROFILE.contact.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D1B58A]"
              >
                GitHub
              </a>
            )}
            {PROFILE.contact.linkedin.url && (
              <a
                href={PROFILE.contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D1B58A]"
              >
                LinkedIn
              </a>
            )}
          </div>

          <p className="text-[#B9B4A8]/80">
            &copy; {year} {PROFILE.name}. Built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}

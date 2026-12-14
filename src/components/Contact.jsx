import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowRight, CheckCircle, AlertTriangle, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const nameInputRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Validating form details...' });

    // Brief async pause for clear loading feedback
    await new Promise((resolve) => setTimeout(resolve, 450));

    // No email backend is configured in this frontend-only build.
    // Report honestly instead of pretending a message was delivered.
    if (!PROFILE.contact.email) {
      setStatus({
        type: 'needs-config',
        message:
          'Your input passed validation, but this frontend-only portfolio does not yet have an email delivery service or recipient email configured. Connect Formspree/EmailJS or set your email in src/data/profile.js.',
      });
      return;
    }

    setStatus({
      type: 'needs-config',
      message:
        'Your input is validated. Connect an email backend (such as Formspree or EmailJS) to send directly from the browser, or open your email client below.',
    });
  };

  const mailtoHref = PROFILE.contact.email
    ? `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      )}`
    : null;

  return (
    <section
      id="contact"
      className="relative bg-[#101B29] text-[#F3F0E8] py-24 sm:py-32 border-t border-[#D1B58A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-7"
          >
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D1B58A]">
                09 · Contact
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FFFFFF] leading-[1.08]">
                Let&apos;s build something meaningful.
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#B9B4A8]">
              Open to entry-level software engineering opportunities, Java development roles, and
              meaningful technical conversations.
            </p>

            <button
              type="button"
              onClick={() => nameInputRef.current?.focus()}
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#D1B58A]/50 hover:border-[#D1B58A] hover:bg-[#26394B]/50 text-xs uppercase tracking-[0.18em] text-[#D1B58A] rounded-sm transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Contact Details (Real details displayed only when supplied) */}
            <div className="pt-6 border-t border-[#D1B58A]/15 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D1B58A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B9B4A8]">
                    Location
                  </div>
                  <div className="text-[#F3F0E8]">{PROFILE.location}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D1B58A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B9B4A8]">
                    Email
                  </div>
                  {PROFILE.contact.email ? (
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="text-[#F3F0E8] hover:text-[#D1B58A] transition-colors"
                    >
                      {PROFILE.contact.email}
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-[#B9B4A8]">
                      {PROFILE.contact.emailPlaceholder}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Accessible Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-sm border border-[#D1B58A]/22 bg-[#142233]/85 p-6 sm:p-9 space-y-5 shadow-editorial-dark"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#D1B58A] mb-2"
                  >
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-3 bg-[#101B29] border border-[#D1B58A]/25 focus:border-[#D1B58A] focus:outline-none rounded-sm text-sm text-[#F3F0E8] placeholder:text-[#B9B4A8]/45"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#D1B58A] mb-2"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 bg-[#101B29] border border-[#D1B58A]/25 focus:border-[#D1B58A] focus:outline-none rounded-sm text-sm text-[#F3F0E8] placeholder:text-[#B9B4A8]/45"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#D1B58A] mb-2"
                >
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Opportunity, collaboration, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-3 bg-[#101B29] border border-[#D1B58A]/25 focus:border-[#D1B58A] focus:outline-none rounded-sm text-sm text-[#F3F0E8] placeholder:text-[#B9B4A8]/45"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#D1B58A] mb-2"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 bg-[#101B29] border border-[#D1B58A]/25 focus:border-[#D1B58A] focus:outline-none rounded-sm text-sm text-[#F3F0E8] placeholder:text-[#B9B4A8]/45 resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`p-4 rounded-sm border text-xs sm:text-sm leading-relaxed flex items-start gap-3 ${
                    status.type === 'error'
                      ? 'bg-rose-950/40 border-rose-400/40 text-rose-200'
                      : status.type === 'needs-config'
                      ? 'bg-[#26394B]/70 border-[#D1B58A]/50 text-[#F3F0E8]'
                      : 'bg-[#101B29] border-[#D1B58A]/40 text-[#D1B58A]'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D1B58A]" aria-hidden="true" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {mailtoHref && status.type === 'needs-config' && (
                      <a
                        href={mailtoHref}
                        className="inline-block underline text-[#D1B58A] font-mono text-xs"
                      >
                        Compose in default email app →
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[11px] font-mono text-[#B9B4A8]/80">
                  Frontend validation active · Email backend integration ready
                </p>

                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D1B58A] text-[#101B29] hover:bg-[#F3F0E8] disabled:opacity-60 text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{status.type === 'loading' ? 'Checking...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

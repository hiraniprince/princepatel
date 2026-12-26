import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { BrandLogo } from '@/components/ui/BrandLogo';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const buildDraftText = () => {
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMsg = message.trim();
    return `Hi Prince,\n\n${trimmedMsg}\n\n—\n${trimmedName}\n${trimmedEmail}`;
  };

  const handleCopyDraft = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormError('Please fill in your name, email address, and project message first.');
      return;
    }
    setFormError('');
    const ok = await copyToClipboard(
      `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${trimmedName}\n\n${buildDraftText()}`,
    );
    if (!ok) return;
    setDraftCopied(true);
    window.setTimeout(() => setDraftCopied(false), 2600);
  };

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      nameRef.current?.focus();
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address (e.g. you@company.com).');
      emailRef.current?.focus();
      return;
    }
    if (!trimmedMsg) {
      setFormError('Please include a brief note about your project or role.');
      msgRef.current?.focus();
      return;
    }

    setFormError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(buildDraftText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
    window.setTimeout(() => setDraftOpened(false), 4000);
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-rule bg-obsidian/88 backdrop-blur-md pt-24 md:pt-36 pb-10 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">
            06
          </span>
          <span className="h-px w-10 bg-copper/60" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-bone-muted uppercase">
            Contact
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Monumental CTA & Verified Direct Contacts */}
          <div className="lg:col-span-7 space-y-10">
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.94] text-bone"
            >
              Let’s build
              <span className="block font-serif italic font-normal text-copper-light tracking-[-0.015em] mt-1">
                something lasting.
              </span>
            </motion.h2>

            <p className="text-[15px] sm:text-base leading-[1.7] text-bone-muted max-w-lg">
              Open to WordPress, Custom CMS Development (Laravel), Shopify, React.js, and full-stack web opportunities — whether freelance collaboration or a full-time engineering role.
            </p>

            {/* Primary Email + Copy Action */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 text-lg sm:text-2xl font-medium tracking-[-0.02em] text-bone hover:text-copper-light transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-copper shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.16em] uppercase px-3 py-1.5 border border-rule-strong text-bone-muted hover:border-copper hover:text-copper-light transition-colors"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-copper-light" strokeWidth={1.75} />
                      <span className="text-copper-light">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Work email */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-bone-dim">
                <span className="uppercase text-copper/85">Work:</span>
                <a
                  href={`mailto:${PROFILE.workEmail}`}
                  className="text-bone-muted hover:text-bone transition-colors"
                >
                  {PROFILE.workEmail}
                </a>
              </div>

              {/* Verified secondary contact details */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-4 border-t border-rule text-sm text-bone-muted">
                <a
                  href={`tel:${PROFILE.phones[0].replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-bone transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-copper" strokeWidth={1.5} aria-hidden="true" />
                  <span>{PROFILE.phones[0]}</span>
                </a>

                <a
                  href={`tel:${PROFILE.phones[1].replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-bone transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-copper/70" strokeWidth={1.5} aria-hidden="true" />
                  <span>{PROFILE.phones[1]}</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bone hover:text-copper-light transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-copper" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated mailto: Brief Composer */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-rule bg-surface/75 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-copper">
                  Send a Brief
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-bone-dim">
                  Opens Mail Client
                </span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim mb-2"
                >
                  Your Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Patel…"
                  className="w-full bg-obsidian border border-rule px-3.5 py-2.5 text-sm text-bone placeholder:text-bone-dim/60 focus-visible:border-copper transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim mb-2"
                >
                  Email Address
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com…"
                  className="w-full bg-obsidian border border-rule px-3.5 py-2.5 text-sm text-bone placeholder:text-bone-dim/60 focus-visible:border-copper transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim mb-2"
                >
                  Project / Opportunity
                </label>
                <textarea
                  ref={msgRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  autoComplete="off"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the website, role, or timeline…"
                  className="w-full bg-obsidian border border-rule px-3.5 py-2.5 text-sm text-bone placeholder:text-bone-dim/60 focus-visible:border-copper transition-colors resize-none"
                />
              </div>

              {formError && (
                <p role="alert" aria-live="polite" className="font-mono text-[11px] text-copper-light">
                  {formError}
                </p>
              )}

              {draftOpened && (
                <p role="status" aria-live="polite" className="font-mono text-[11px] text-bone-muted">
                  Email draft prepared for {PROFILE.email}.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="inline-flex items-center justify-center gap-2 bg-bone text-obsidian py-3.5 text-sm font-medium tracking-[-0.01em] hover:bg-copper-light transition-colors duration-300"
                >
                  <span>Compose Draft</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-cursor="COPY"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-2 border border-rule-strong text-bone py-3.5 text-sm font-medium tracking-[-0.01em] hover:border-copper hover:text-copper-light transition-colors duration-300"
                >
                  {draftCopied ? (
                    <>
                      <Check className="w-4 h-4 text-copper-light" strokeWidth={1.75} aria-hidden="true" />
                      <span className="text-copper-light">Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Legal & Navigation Baseline */}
        <div className="mt-20 pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.16em] uppercase text-bone-dim">
          <div className="flex items-center gap-3">
            <BrandLogo variant="copper" size="sm" />
            <span>© 2026 {PROFILE.fullName}</span>
          </div>
          <span>{PROFILE.location}</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-bone-muted hover:text-copper-light transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

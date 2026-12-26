import { lazy, Suspense, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '@/data/profile';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { TechLogo } from '@/components/ui/TechLogo';
import { HairlineStackFigure } from '@/components/ui/HairlineStackFigure';
import { TiltFrame } from '@/components/ui/TiltFrame';
import { ProjectPlate } from '@/components/sections/ProjectPlates';
import { useLocalTime } from '@/hooks/usePortfolioHooks';
import { cn } from '@/lib/utils';
import avatar3dImg from '@/assets/prince-avatar-3d.webp';

const TitaniumLatticeScene = lazy(() =>
  import('./TitaniumLatticeScene').then((m) => ({ default: m.TitaniumLatticeScene })),
);

const V2_NAV = [
  { label: 'Overview', href: '#v2-about' },
  { label: 'Stack', href: '#v2-stack' },
  { label: 'Experience', href: '#v2-experience' },
  { label: 'Projects', href: '#v2-projects' },
  { label: 'Contact', href: '#v2-contact' },
];

async function copyText(text: string): Promise<boolean> {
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

export function V2Portfolio({
  scrollRef,
  reducedMotion,
  isMobile,
}: {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const time = useLocalTime(PROFILE.timeZone);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [copied, setCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const activeProject = PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];

  const handleCopyEmail = async () => {
    if (await copyText(PROFILE.email)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      nameRef.current?.focus();
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address (e.g. you@company.com).');
      emailRef.current?.focus();
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief note about your project or role.');
      msgRef.current?.focus();
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Hi Prince,\n\n${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Fill in your name, email, and message first.');
      return;
    }
    setError('');
    const ok = await copyText(
      `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${name.trim()}\n\nHi Prince,\n\n${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`,
    );
    if (ok) {
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-[#06080d] text-[#eef2f6] selection:bg-emerald-400/25 selection:text-white"
      style={{ fontFamily: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* Subtle blueprint dot grid background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Distinct V2 3D Monolith Lattice Scene */}
      <Suspense fallback={null}>
        <TitaniumLatticeScene
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Suspense>

      {/* Top Glass Header */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.08] bg-[#06080d]/75 backdrop-blur-xl">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#v2-top" className="hover:opacity-90 transition-opacity" aria-label="Prince Hirani Home">
            <BrandLogo variant="titanium" size="md" showWordmark />
          </a>

          <nav aria-label="Primary V2" className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full p-1">
            {V2_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300/80 hover:text-white hover:bg-white/[0.07] px-3.5 py-1.5 rounded-full transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.12em] text-slate-400 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              AMD {time || '--:--'} IST
            </span>
            <a
              href="#v2-contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#eef2f6] text-[#06080d] px-4 py-2 text-xs font-semibold hover:bg-emerald-300 transition-colors"
            >
              Hire / Collaborate
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-200"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden bg-[#06080d]/95 backdrop-blur-xl pt-24 px-6 flex flex-col gap-2"
          >
            {V2_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-medium py-4 border-b border-white/10 text-slate-100"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 pt-20 pb-24 space-y-24 md:space-y-32">
        {/* HERO: Split-Stage Command Center with 3D Avatar Spotlight */}
        <section id="v2-top" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[calc(100svh-6.5rem)] py-4">
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-3.5 py-1.5 font-mono text-[11px] text-emerald-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[74px] font-semibold tracking-[-0.045em] leading-[0.95] text-white"
            >
              Building fast web
              <span className="block text-slate-400 font-light mt-1">
                & custom Laravel CMS.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="text-sm sm:text-base leading-[1.65] text-slate-300/85 max-w-xl"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Primary Stack Logo Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-wrap gap-2"
            >
              {['WordPress', 'Laravel', 'React.js', 'Shopify', 'Elementor', 'Figma'].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-200"
                >
                  <TechLogo name={tech} className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{tech}</span>
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#v2-projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#06080d] px-5 py-3 text-sm font-semibold hover:bg-emerald-300 transition-colors"
              >
                Explore Projects
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href="#v2-contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] text-white px-5 py-3 text-sm font-medium hover:border-white/35 transition-colors"
              >
                Contact Prince
              </a>
            </motion.div>
          </div>

          {/* Right: 3D Avatar Bento Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltFrame intensity={5} className="max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
              <div className="relative rounded-2xl border border-white/[0.1] bg-[#0c1018]/88 backdrop-blur-xl p-3.5 space-y-3 border-beam-titanium">
                <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10 bg-[#090b10]">
                  <img
                    src={avatar3dImg}
                    alt="3D Avatar of Prince N. Hirani"
                    width={768}
                    height={768}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
                    style={{
                      background: 'linear-gradient(180deg, transparent, rgba(6,8,13,0.9))',
                    }}
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-lg font-semibold text-white leading-tight">{PROFILE.fullName}</p>
                      <p className="font-mono text-[10.5px] text-emerald-300 uppercase tracking-[0.14em] mt-0.5">
                        Web Developer · Ahmedabad
                      </p>
                    </div>
                    <span className="rounded-md border border-white/15 bg-[#06080d]/80 px-2.5 py-1 font-mono text-[10px] text-slate-200">
                      4+ YRS
                    </span>
                  </div>
                </div>

                {/* Quick Bento Mini-Metrics */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                    <p className="text-lg font-semibold text-white">04</p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-400">Builders</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                    <p className="text-lg font-semibold text-white">2019</p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-400">Started</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                    <p className="text-lg font-semibold text-emerald-300">AI</p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slate-400">Certified</p>
                  </div>
                </div>
              </div>
            </TiltFrame>
          </motion.div>
        </section>

        {/* ABOUT & STRENGTHS BENTO */}
        <section id="v2-about" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300 mb-2">
                01 · Overview
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
                Profile & Engineering Ethos
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              {PROFILE.location}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0c1018]/82 backdrop-blur-md p-7 sm:p-9 space-y-5">
              <p className="text-xl sm:text-2xl font-medium leading-[1.35] text-white tracking-[-0.02em]">
                {PROFILE.aboutLead}
              </p>
              <div className="space-y-4 text-sm sm:text-[15px] leading-[1.72] text-slate-300/85">
                {PROFILE.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                  Architecture Layering · Hover Figure
                </span>
                <div className="w-36 shrink-0">
                  <HairlineStackFigure variant="titanium" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/[0.09] bg-[#0c1018]/80 backdrop-blur-md p-7 sm:p-9 flex flex-col justify-between gap-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                Core Strengths
              </p>
              <div className="divide-y divide-white/[0.08]">
                {PROFILE.strengths.map((s) => (
                  <div key={s.index} className="py-3.5 first:pt-0 last:pb-0 flex gap-3.5">
                    <span className="font-mono text-[10.5px] text-emerald-300/90 mt-0.5">{s.index}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{s.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES 2x2 BENTO MATRIX (Every tech has its SVG logo) */}
        <section id="v2-stack" className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300 mb-2">
              02 · Stack & Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
              Technologies & Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAPABILITIES.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-white/[0.09] bg-[#0c1018]/80 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em]">
                    <span className="text-emerald-300">{group.index} · {group.title}</span>
                    <span className="text-slate-500">{group.items.length} Items</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{group.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.025] hover:border-emerald-300/35 hover:bg-white/[0.05] px-3.5 py-3 flex items-start gap-3 transition-colors"
                    >
                      <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 text-slate-100 mt-0.5">
                        <TechLogo name={skill.techKey} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white leading-tight">{skill.name}</p>
                        {skill.context && (
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{skill.context}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE 2-COLUMN EXECUTIVE CARDS */}
        <section id="v2-experience" className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300 mb-2">
              03 · Experience
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
              Work History
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-white/[0.09] bg-[#0c1018]/80 backdrop-blur-md p-7 sm:p-9 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-3 py-1 font-mono text-[10.5px] text-emerald-300">
                      {item.duration}
                    </span>
                    <span className="font-mono text-[10.5px] text-slate-400">{item.index}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-white tracking-[-0.025em]">
                      {item.company}
                    </h3>
                    <p className="text-base text-slate-300 mt-0.5">{item.role}</p>
                    <p className="font-mono text-[10.5px] text-slate-500 mt-1">{item.periodNote}</p>
                  </div>

                  <p className="text-sm text-slate-300/85 leading-relaxed">{item.summary}</p>

                  <ul className="space-y-2 pt-1">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 mt-2 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-slate-200"
                    >
                      <TechLogo name={tech} className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TABBED INTERACTIVE PROJECT SHOWCASE */}
        <section id="v2-projects" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300 mb-2">
                04 · Projects
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
                Interactive Case Showcase
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjectId(proj.id)}
                  className={cn(
                    'px-3.5 py-2 rounded-lg font-mono text-[11px] transition-colors',
                    proj.id === activeProjectId
                      ? 'bg-white text-[#06080d] font-medium'
                      : 'text-slate-400 hover:text-white',
                  )}
                >
                  {proj.index} · {proj.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-white/[0.1] bg-[#0c1018]/85 backdrop-blur-md p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              <div className="lg:col-span-6 min-h-[360px]">
                <ProjectPlate type={activeProject.plateType} compact={false} />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
                <div className="space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                    {activeProject.category}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                    {activeProject.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {activeProject.contribution.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-slate-200"
                      >
                        <TechLogo name={tech} className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/[0.08] px-4 py-2 font-mono text-xs text-emerald-300 hover:bg-emerald-400/[0.15] transition-colors"
                    >
                      <span>Visit {activeProject.liveLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Delivery Domains Strip */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {PROFILE.deliveryDomains.map((domain) => (
              <div
                key={domain}
                className="rounded-xl border border-white/[0.08] bg-[#0c1018]/75 px-3.5 py-3 text-xs text-slate-300 leading-snug"
              >
                {domain}
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#0c1018]/80 backdrop-blur-md p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Education</span>
            </div>
            <div className="divide-y divide-white/[0.08]">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-base font-medium text-white">{edu.degree}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{edu.institution} · {edu.board}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-slate-300">
                    <span className="text-emerald-300">{edu.year}</span>
                    <span className="block text-[11px] text-slate-400">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-emerald-400/25 bg-[#0c1018]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Certification</span>
            </div>
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <TechLogo name="Google AI" className="w-5 h-5 text-emerald-300" />
                  <h3 className="text-3xl font-semibold text-white">{c.title}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{c.description}</p>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400 pt-2 border-t border-white/10">
                  {c.issuer} · {c.source}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT COMMAND BLOCK */}
        <section id="v2-contact" className="rounded-3xl border border-white/[0.1] bg-[#0c1018]/90 backdrop-blur-xl p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              05 · Contact
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-white leading-[1.02]">
              Ready to build your next platform?
            </h2>
            <p className="text-sm sm:text-base text-slate-300/85 leading-relaxed max-w-md">
              Available for WordPress engineering, Custom CMS Development (Laravel), Shopify storefronts, React.js frontends, and dedicated ongoing website support.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-lg font-medium text-white hover:text-emerald-300 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase text-slate-300 hover:border-emerald-300/50 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="font-mono text-xs text-slate-400">
                Work: <a href={`mailto:${PROFILE.workEmail}`} className="text-slate-300 hover:text-white">{PROFILE.workEmail}</a>
              </p>
              <div className="flex flex-wrap gap-5 pt-2 text-sm text-slate-300">
                <a href={`tel:${PROFILE.phones[0].replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                  {PROFILE.phones[0]}
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-emerald-300">
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="v2-name" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  ref={nameRef}
                  id="v2-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Patel…"
                  className="w-full rounded-xl bg-[#06080d] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="v2-email" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  ref={emailRef}
                  id="v2-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com…"
                  className="w-full rounded-xl bg-[#06080d] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:border-emerald-400 transition-colors"
                />
              </div>
            </div>
            <div>
              <label htmlFor="v2-message" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
                Project / Opportunity
              </label>
              <textarea
                ref={msgRef}
                id="v2-message"
                name="message"
                rows={4}
                autoComplete="off"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, CMS requirement, or role…"
                className="w-full rounded-xl bg-[#06080d] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:border-emerald-400 resize-none transition-colors"
              />
            </div>
            {error && <p role="alert" aria-live="polite" className="font-mono text-xs text-emerald-300">{error}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#06080d] py-3.5 text-sm font-semibold hover:bg-emerald-300 transition-colors"
              >
                Compose Email <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-live="polite"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] text-white py-3.5 text-sm font-medium hover:border-emerald-300/50 transition-colors"
              >
                {draftCopied ? <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                {draftCopied ? 'Draft Copied' : 'Copy Brief'}
              </button>
            </div>
          </form>
        </section>

        {/* Footer */}
        <footer className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
          <div className="flex items-center gap-3">
            <BrandLogo variant="titanium" size="sm" />
            <span>© 2026 {PROFILE.fullName}</span>
          </div>
          <span>Midnight Titanium Edition · V2</span>
          <a href="#v2-top" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-300 transition-colors">
            Top <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </footer>
      </main>
    </div>
  );
}

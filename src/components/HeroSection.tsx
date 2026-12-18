import {motion} from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  HERO_METRICS,
  PERSONAL_INFO,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import {ProfileArtwork} from './ProfileArtwork';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({onOpenResume}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(
    PERSONAL_INFO.typingRoles[0],
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const currentRole = PERSONAL_INFO.typingRoles[roleIndex];

    const timer = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentRole.length) {
            setDisplayedText(currentRole.slice(0, displayedText.length + 1));
          } else {
            window.setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(currentRole.slice(0, displayedText.length - 1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
          }
        }
      },
      isDeleting ? 38 : 68,
    );

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8 lg:pt-16"
    >
      {/* Split-screen hero */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left typographic column */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="text-xs font-medium tracking-wide text-violet-300 sm:text-sm">
            {PERSONAL_INFO.availability}
            <span className="mx-2 text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">{PERSONAL_INFO.location}</span>
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            {PERSONAL_INFO.name}
          </h1>

          <div className="mt-3 flex min-h-[2rem] items-center text-lg font-medium text-slate-200 sm:text-xl">
            <span className="text-violet-400">{displayedText}</span>
            <span
              className="ml-0.5 inline-block h-5 w-[2px] bg-violet-400 animate-pulse"
              aria-hidden="true"
            />
          </div>

          <p className="mt-2 text-sm text-slate-400">
            {PERSONAL_INFO.roleHeadline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            “{PERSONAL_INFO.tagline}”
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Primary & secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#04060E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={RESUME_PDF_PATH}
              download="RAJSHEKHAR_DK_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-violet-400/50 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Preview PDF</span>
            </button>
          </div>

          {/* Social icon row */}
          <div className="mt-6 flex items-center gap-4 pt-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rajshekhar DK GitHub Profile"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rajshekhar DK LinkedIn Profile"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-slate-900/50 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right visual artwork column */}
        <motion.div
          initial={{opacity: 0, scale: 0.97}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          className="lg:col-span-5"
        >
          <ProfileArtwork />
        </motion.div>
      </div>

      {/* Full-width 4-column metric strip below hero split */}
      <motion.div
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
        className="mt-10 grid grid-cols-2 divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-slate-950/50 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
            <div className="font-mono text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-slate-400">{metric.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

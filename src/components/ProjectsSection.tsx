import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FolderGit2,
  Github,
  Layers,
  Mail,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  PERSONAL_INFO,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import {ProjectArtwork} from './ProjectArtwork';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Healthcare AI',
  'Generative AI',
  'Computer Vision',
  'Robotics & IoT',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [githubNoticeProject, setGithubNoticeProject] =
    useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setGithubNoticeProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGithubClick = (project: ProjectItem) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setGithubNoticeProject(project);
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-violet-400">
            03. Featured Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Applied AI, RAG, computer vision, and autonomous systems
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-slate-900/70 p-1"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            layout
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="glass-surface glass-surface-hover group flex flex-col overflow-hidden rounded-2xl"
          >
            {/* Visual Showcase Frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-slate-950">
              <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                <ProjectArtwork projectId={project.id} />
              </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-violet-300">
                  <span>{project.category}</span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-400">{project.subtitle}</span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Clean unboxed technology stack metadata */}
                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="text-xs font-medium text-slate-400">
                    Stack:{' '}
                    <span className="text-slate-200">
                      {project.technologies.join(' · ')}
                    </span>
                  </p>
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleGithubClick(project)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub Repo</span>
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Project Architecture Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-xs font-medium text-violet-300">
                {activeProject.category} · {activeProject.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.08]">
                <ProjectArtwork projectId={activeProject.id} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {activeProject.description}
              </p>

              {/* Pipeline Architecture Flow */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  System Pipeline
                </h4>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-200">
                  {activeProject.architectureFlow.map((step, i) => (
                    <div key={step} className="inline-flex items-center gap-2">
                      <span className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-violet-100">
                        {step}
                      </span>
                      {i < activeProject.architectureFlow.length - 1 && (
                        <ArrowRight
                          className="h-3.5 w-3.5 text-slate-500"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Technologies: {activeProject.technologies.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const target = activeProject;
                    setActiveProject(null);
                    handleGithubClick(target);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-slate-900/70 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-violet-400/50 cursor-pointer"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Repository Status</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Safe GitHub Placeholder Dialog (no fabricated URLs) */}
      <AnimatePresence>
        {githubNoticeProject && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setGithubNoticeProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="github-placeholder-title"
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 10}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 10}}
              transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative w-full max-w-md rounded-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setGithubNoticeProject(null)}
                aria-label="Close repository notice"
                className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                <FolderGit2 className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3
                id="github-placeholder-title"
                className="mt-4 font-display text-lg font-bold text-white"
              >
                {githubNoticeProject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {githubNoticeProject.githubNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Visit GitHub Profile</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                    `Code Inquiry: ${githubNoticeProject.title}`,
                  )}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Source</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

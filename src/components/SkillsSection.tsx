import {motion} from 'framer-motion';
import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {useState} from 'react';
import {SKILL_GROUPS, type SkillGroup} from '../data/portfolioData';

type SkillFilter = 'all' | 'ai-data' | 'infra-tools';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  chart: BarChart3,
  workflow: GitBranch,
  cloud: Cloud,
  database: Database,
  wrench: Wrench,
};

const FILTER_MAP: Record<SkillFilter, string[]> = {
  all: SKILL_GROUPS.map((g) => g.id),
  'ai-data': ['programming', 'ai-ml', 'genai', 'analytics'],
  'infra-tools': ['mlops', 'cloud', 'database', 'tools'],
};

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleGroups = SKILL_GROUPS.filter((g) =>
    FILTER_MAP[filter].includes(g.id),
  );

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-violet-400">
            02. Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Full-stack AI, data, and cloud engineering toolkit
          </h2>
        </div>

        {/* Interactive filter segmented control */}
        <div
          role="group"
          aria-label="Filter skill domains"
          className="inline-flex self-start rounded-xl border border-white/[0.08] bg-slate-900/70 p-1"
        >
          {(
            [
              {id: 'all', label: 'All Domains'},
              {id: 'ai-data', label: 'AI & Data'},
              {id: 'infra-tools', label: 'MLOps & Cloud'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleGroups.map((group, idx) => {
          const Icon = ICON_MAP[group.iconName];
          return (
            <motion.div
              key={group.id}
              layout
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface glass-surface-hover group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {String(group.items.length).padStart(2, '0')} skills
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {group.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-4">
                <ul className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-sm font-medium text-slate-200">
                  {group.items.map((item, itemIdx) => (
                    <li key={item} className="inline-flex items-center gap-2.5">
                      <span>{item}</span>
                      {itemIdx < group.items.length - 1 && (
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

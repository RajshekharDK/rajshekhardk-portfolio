import {motion} from 'framer-motion';
import {Award, Calendar, GraduationCap, MapPin} from 'lucide-react';
import {ACHIEVEMENT, EDUCATION} from '../data/portfolioData';

export function EducationAndAchievements() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      {/* Education Section */}
      <section id="education" className="scroll-mt-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-violet-400">
            04. Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Academic foundation in Computer Science
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.degree}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-violet-300">
                  {item.institution}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.details}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="mt-20 scroll-mt-20 sm:mt-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-violet-400">
            05. Honors &amp; Achievements
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Merit recognition in engineering
          </h2>
        </div>

        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="glass-surface relative mt-10 overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          {/* Subtle radial highlight */}
          <div
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs text-slate-400">
                  <span className="font-medium text-violet-300">
                    {ACHIEVEMENT.organization}
                  </span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">
                    {ACHIEVEMENT.period}
                  </span>
                </div>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {ACHIEVEMENT.title}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {ACHIEVEMENT.description}
              </p>
            </div>

            {/* Tabular Scholarship Breakdown */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 lg:col-span-4 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
                  {ACHIEVEMENT.totalAmount}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  Total Scholarship Awarded
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-violet-300 tabular-nums">
                  {ACHIEVEMENT.annualAmount}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  Annual Stipend
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-slate-200 tabular-nums">
                  {ACHIEVEMENT.duration}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  Full B.E. Tenure
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

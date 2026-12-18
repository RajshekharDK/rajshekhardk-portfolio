import {motion} from 'framer-motion';
import {BrainCircuit, Eye, HeartPulse, Radio} from 'lucide-react';
import {PERSONAL_INFO} from '../data/portfolioData';

const FOCUS_PILLARS = [
  {
    icon: HeartPulse,
    title: 'Healthcare AI & Triage',
    detail:
      'End-to-end diagnostic assistants combining NLP symptom analysis, risk scoring, and CNN imaging.',
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI & RAG',
    detail:
      'Grounded LLM pipelines built with LangChain and Pinecone vector retrieval for accurate answers.',
  },
  {
    icon: Eye,
    title: 'Computer Vision & OCR',
    detail:
      'Image preprocessing and convolutional deep learning models for handwritten document digitization.',
  },
  {
    icon: Radio,
    title: 'Autonomous Embedded Systems',
    detail:
      'Sensor-driven surveillance hardware integrating infrared sensing, night vision, and wireless control.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <motion.div
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, margin: '-80px'}}
        transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-violet-400">
            01. About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Engineering intelligent systems from concept to deployment
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.aboutBio}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface glass-surface-hover rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {pillar.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

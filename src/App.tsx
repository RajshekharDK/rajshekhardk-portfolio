import {MotionConfig} from 'framer-motion';
import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {EducationAndAchievements} from './components/EducationAndAchievements';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {NeuralBackground} from './components/NeuralBackground';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeModal} from './components/ResumeModal';
import {SkillsSection} from './components/SkillsSection';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden text-slate-100">
        <NeuralBackground />
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="h-px w-full bg-white/[0.06]" />
          </div>
          <AboutSection />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="h-px w-full bg-white/[0.06]" />
          </div>
          <SkillsSection />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="h-px w-full bg-white/[0.06]" />
          </div>
          <ProjectsSection />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="h-px w-full bg-white/[0.06]" />
          </div>
          <EducationAndAchievements />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="h-px w-full bg-white/[0.06]" />
          </div>
          <ContactSection />
        </main>

        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

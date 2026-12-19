import { useState } from 'react';
import { ContactModal, type ContactPreset } from './components/ContactModal';
import { ExperienceDetailModal } from './components/ExperienceDetailModal';
import { HeroAmbientCanvas } from './components/HeroAmbientCanvas';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import type {
  ExperienceItem,
  ProjectCaseStudy,
} from './data/rachitData';
import { SITE_ASSETS } from './data/siteAssets';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export default function App() {
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState<ContactPreset | null>(null);

  const openContact = (preset: ContactPreset | null = null) => {
    setContactPreset(preset);
    setContactOpen(true);
  };

  const handleDiscussProject = (project: ProjectCaseStudy) => {
    setActiveProject(null);
    openContact({
      topic: 'Product Management',
      projectReference: project.title,
    });
  };

  return (
    <main
      className="relative min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      {/* Fixed 3D orbital background that stays in place while dark sections scroll over it */}
      <HeroAmbientCanvas />

      <HeroSection
        portrait={SITE_ASSETS.portrait}
        resumePdf={SITE_ASSETS.resumePdf}
        onOpenContact={() => openContact()}
      />

      <EducationSection />

      <SkillsSection />

      <ExperienceSection
        galleries={SITE_ASSETS.galleries}
        onSelectExperience={(exp) => setActiveExperience(exp)}
      />

      <AchievementsSection />

      <ProjectsSection
        galleries={SITE_ASSETS.galleries}
        onSelectProject={(project) => setActiveProject(project)}
      />

      <LeadershipSection
        educationMedia={SITE_ASSETS.galleries.education}
      />

      <ContactSection
        links={SITE_ASSETS.links}
        resumePdf={SITE_ASSETS.resumePdf}
        onOpenContactModal={() => openContact()}
      />

      <ExperienceDetailModal
        experience={activeExperience}
        media={
          activeExperience?.assetSlot
            ? SITE_ASSETS.galleries[activeExperience.assetSlot]
            : []
        }
        onClose={() => setActiveExperience(null)}
      />

      <ProjectCaseStudyModal
        project={activeProject}
        media={activeProject ? SITE_ASSETS.galleries[activeProject.assetSlot] : []}
        onClose={() => setActiveProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      <ContactModal
        isOpen={contactOpen}
        preset={contactPreset}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}

import { useState } from 'react';
import { AssetManagerDrawer } from './components/AssetManagerDrawer';
import { ContactModal, type ContactPreset } from './components/ContactModal';
import { ExperienceDetailModal } from './components/ExperienceDetailModal';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import type {
  AssetGalleryKey,
  ExperienceItem,
  ProjectCaseStudy,
} from './data/rachitData';
import { usePortfolioAssets } from './hooks/usePortfolioAssets';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export default function App() {
  const assets = usePortfolioAssets();
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState<ContactPreset | null>(null);
  const [assetDrawerOpen, setAssetDrawerOpen] = useState(false);
  const [assetFocus, setAssetFocus] = useState<string | null>(null);

  const openContact = (preset: ContactPreset | null = null) => {
    setContactPreset(preset);
    setContactOpen(true);
  };

  const openAssetManager = (focus: string | AssetGalleryKey = 'personal') => {
    setAssetFocus(focus);
    setAssetDrawerOpen(true);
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
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection
        portrait={assets.portrait}
        resumePdf={assets.resumePdf}
        onOpenContact={() => openContact()}
        onOpenAssetManager={openAssetManager}
      />

      <EducationSection />

      <SkillsSection />

      <ExperienceSection
        galleries={assets.galleries}
        onSelectExperience={(exp) => setActiveExperience(exp)}
      />

      <AchievementsSection />

      <ProjectsSection
        galleries={assets.galleries}
        onSelectProject={(project) => setActiveProject(project)}
        onOpenAssetSlot={(slot) => openAssetManager(slot)}
      />

      <LeadershipSection
        educationMedia={assets.galleries.education}
        onOpenAssetManager={openAssetManager}
      />

      <ContactSection
        links={assets.links}
        resumePdf={assets.resumePdf}
        onOpenContactModal={() => openContact()}
        onOpenAssetManager={openAssetManager}
      />

      <ExperienceDetailModal
        experience={activeExperience}
        media={
          activeExperience?.assetSlot
            ? assets.galleries[activeExperience.assetSlot]
            : []
        }
        onClose={() => setActiveExperience(null)}
        onOpenAssetSlot={(slot) => openAssetManager(slot)}
      />

      <ProjectCaseStudyModal
        project={activeProject}
        media={activeProject ? assets.galleries[activeProject.assetSlot] : []}
        onClose={() => setActiveProject(null)}
        onOpenAssetSlot={(slot) => openAssetManager(slot)}
        onDiscussProject={handleDiscussProject}
      />

      <ContactModal
        isOpen={contactOpen}
        preset={contactPreset}
        onClose={() => setContactOpen(false)}
      />

      <AssetManagerDrawer
        isOpen={assetDrawerOpen}
        initialFocus={assetFocus}
        assets={assets}
        onClose={() => setAssetDrawerOpen(false)}
      />
    </main>
  );
}

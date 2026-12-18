import type { SectionId } from '../portfolio.types';
import { MainSection } from './MainSection';
import { AboutSection } from './AboutSection';
import { SkillsSection } from './SkillsSection';
import { ExperienceSection } from './ExperienceSection';
import { ContactSection } from './ContactSection';
import {
  DigiLogProject,
  DocRenameProject,
  FindMeWorkerProject,
  LighthouseProject,
  RoomPortfolioProject,
  SecRenameProject,
} from './ProjectSections';

export function PortfolioSection({
  id,
  onOpen,
  onOpenSecRename,
}: {
  id: SectionId;
  onOpen: (id: SectionId) => void;
  onOpenSecRename?: () => void;
}) {
  switch (id) {
    case 'main':
      return <MainSection onExplore={() => onOpen('findmeworker')} onOpen={onOpen} />;
    case 'about':
      return <AboutSection />;
    case 'skills':
      return <SkillsSection />;
    case 'experience':
      return <ExperienceSection />;
    case 'contact':
      return <ContactSection />;
    case 'findmeworker':
      return <FindMeWorkerProject onOpen={onOpen} />;
    case 'digilog':
      return <DigiLogProject onOpen={onOpen} />;
    case 'docrename':
      return <DocRenameProject onOpen={onOpen} />;
    case 'lighthouse':
      return <LighthouseProject onOpen={onOpen} />;
    case 'autorename':
      return <SecRenameProject onOpenDemo={onOpenSecRename} onOpen={onOpen} />;
    case 'portfolio':
      return <RoomPortfolioProject onOpen={onOpen} />;
  }
}

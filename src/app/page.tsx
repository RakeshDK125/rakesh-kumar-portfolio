import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProfilesSection } from "@/components/sections/ProfilesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { isContactDeliveryConfigured } from "@/lib/contact-config";
import { getApprovedGitHubRepositories } from "@/lib/github";

export default async function HomePage() {
  const [{ repositories, source }, contactFormEnabled] = await Promise.all([
    getApprovedGitHubRepositories(),
    Promise.resolve(isContactDeliveryConfigured()),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <ProjectsSection />
      <SkillsSection />
      <GitHubSection repositories={repositories} source={source} />
      <EducationSection />
      <ProfilesSection />
      <ContactSection contactFormEnabled={contactFormEnabled} />
    </>
  );
}

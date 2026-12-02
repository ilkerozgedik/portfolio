import { ContactFooter } from "./src/components/contact-footer";
import { ExperienceSection } from "./src/components/experience-section";
import { Header } from "./src/components/header";
import { Hero } from "./src/components/hero";
import { ProjectsSection } from "./src/components/projects-section";
import { SkillsSection } from "./src/components/skills-section";

const App = () => (
  <div className="min-h-screen bg-canvas text-ink">
    <Header />
    <main>
      <Hero />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
    </main>
    <ContactFooter />
  </div>
);

export default App;

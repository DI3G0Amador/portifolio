import { createFileRoute } from '@tanstack/react-router';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { TechStackGrid } from '../components/TechStackGrid';
import { EducationSection } from '../components/EducationSection';
import { AgentReadyBrief } from '../components/AgentReadyBrief';
import { ContactSection } from '../components/ContactSection';

export const Route = createFileRoute('/')({ component: Index });

function Index() {
  return (
    <>
      {/* 00 / Hero Introduction */}
      <HeroSection />

      {/* 01 / Da Ideia à Produção (Soluções & Consultoria) */}
      <ServicesSection />

      {/* 02 / Trajetória Técnica (Complete CV Experience) */}
      <ExperienceTimeline />

      {/* 03 / Projetos em Destaque (Featured Real Projects) */}
      <ProjectsShowcase />

      {/* 04 / Stack Técnica & Competências */}
      <TechStackGrid />

      {/* 05 / Formação Acadêmica & Idiomas */}
      <EducationSection />

      {/* 06 / Agent-Ready Brief (LLM / AI Harness Ready) */}
      <AgentReadyBrief />

      {/* 07 / Contato & Conexão Direta */}
      <ContactSection />
    </>
  );
}

import { createFileRoute } from '@tanstack/react-router';
import { HeroSection } from '../components/HeroSection';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { SkillsMatrix } from '../components/SkillsMatrix';
import { ArchitectureEstimator } from '../components/ArchitectureEstimator';
import { ContactSection } from '../components/ContactSection';

export const Route = createFileRoute('/')({ component: Index });

function Index() {
  const triggerTerminal = () => {
    window.dispatchEvent(new CustomEvent('open-terminal'));
  };

  return (
    <>
      <HeroSection onOpenTerminal={triggerTerminal} />

      {/* 01 / Sobre o trabalho */}
      <section id="sobre" className="section about-section">
        <div className="section-grid">
          <span className="section-label">01 / Sobre o trabalho</span>
          <div>
            <p className="section-copy">
              Engenheiro e Arquiteto de Software Full Stack com sólida atuação na Romi em sistemas de monitoramento industrial, IoT e IA.
            </p>
            <p className="section-copy">
              "Com o avanço da inteligência artificial, tirar um MVP do papel ficou rápido. O verdadeiro desafio surge no dia seguinte: garantir segurança, alto desempenho e escalabilidade quando os usuários chegam. Arqujeto sistemas de IA prontos para crescer sem comprometer a sua operação."
            </p>
            
            <div className="stats">
              <div className="stat">
                <span className="stat-number">80%</span>
                <span className="stat-label">Redução no Tempo de Carga (15s ➔ 3s)</span>
              </div>
              <div className="stat">
                <span className="stat-number">MQTT</span>
                <span className="stat-label">Migração IoT de Alta Vazão</span>
              </div>
              <div className="stat">
                <span className="stat-number">01</span>
                <span className="stat-label">Visão de Ponta a Ponta & Mentoria</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Especialidades & Cases */}
      <section id="especialidades" className="section">
        <div className="section-grid">
          <span className="section-label">02 / Especialidades</span>
          <h2 className="section-heading">
            Rigor técnico.<br />
            <em>Impacto real.</em>
          </h2>
        </div>
        <div className="services">
          <div className="service-row">
            <span className="service-num">01</span>
            <h3 className="service-title">Arquitetura & Otimização</h3>
            <p className="service-detail">Reengenharia de código legado com redução de 80% no tempo de resposta e estruturas Multi-Tenant.</p>
            <span className="service-arrow">↗</span>
          </div>
          <div className="service-row">
            <span className="service-num">02</span>
            <h3 className="service-title">IoT Industrial & Tempo Real</h3>
            <p className="service-detail">Migração de Socket.io para MQTT para dados de alta vazão e monitoramento de máquinas na Romi.</p>
            <span className="service-arrow">↗</span>
          </div>
          <div className="service-row">
            <span className="service-num">03</span>
            <h3 className="service-title">IA & Soluções SaaS</h3>
            <p className="service-detail">Integração prática de APIs OpenAI/Gemini, Supabase RLS, TypeScript, React e Next.js.</p>
            <span className="service-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* 03 / Cases & Blueprints */}
      <ProjectsShowcase />

      {/* 04 / Dimensionamento de Arquitetura Interativo */}
      <ArchitectureEstimator />

      {/* 05 / Matriz Técnica */}
      <SkillsMatrix />

      {/* 06 / Método */}
      <section className="section method-section">
        <div className="section-grid">
          <span className="section-label">06 / Método de Trabalho</span>
          <p className="section-copy">Estratégia de engenharia com foco na resolução de desafios complexos.</p>
        </div>
        <div className="method-list">
          <div className="method-row">
            <span className="section-label">01</span>
            <h3>Entender</h3>
            <p>Mapeio os requisitos de negócio, gargalos do sistema e projeção de carga para isolar o problema real.</p>
          </div>
          <div className="method-row">
            <span className="section-label">02</span>
            <h3>Desenhar</h3>
            <p>Elaboro uma arquitetura limpa, segura e escalável com escolha precisa de protocolos e bancos de dados.</p>
          </div>
          <div className="method-row">
            <span className="section-label">03</span>
            <h3>Construir & Guiar</h3>
            <p>Implemento a solução e guio a equipe em boas práticas, code review e sustentação de código.</p>
          </div>
        </div>
      </section>

      {/* 07 / Contato */}
      <ContactSection />
    </>
  );
}

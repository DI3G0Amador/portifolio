import { useState } from 'react';

interface ProjectItem {
  id: string;
  title: string;
  category: 'iot' | 'architecture' | 'saas';
  subtitle: string;
  description: string;
  impactMetrics: string[];
  stack: string[];
  githubUrl?: string;
}

export const ProjectsShowcase: React.FC = () => {
  const [filter] = useState<'all' | 'iot' | 'architecture' | 'saas'>('all');

  const projects: ProjectItem[] = [
    {
      id: 'romi-iot',
      title: 'Sistema Crítico de Monitoramento Industrial (Romi)',
      category: 'iot',
      subtitle: 'Migração Arquitetural Socket.io ➔ MQTT & Relatórios Industriais',
      description:
        'Liderança na rearquitetura do protocolo de comunicação em tempo real para monitoramento de máquinas industriais na Romi. Substituição de WebSockets tradicionais por MQTT para alta vazão, baixa latência e resiliência de dados.',
      impactMetrics: ['Alta Vazão de Dados de Máquinas', 'Protocolo MQTT Otimizado', 'PWAs com Operação Offline'],
      stack: ['TypeScript', 'Node.js', 'MQTT', 'WebSockets', 'React', 'Docker'],
      githubUrl: 'https://github.com/diegoamador',
    },
    {
      id: 'performance-reengineering',
      title: 'Reengenharia & Otimização de Performance Legada',
      category: 'architecture',
      subtitle: 'Redução de 80% no Tempo de Carregamento de Dados (15s ➔ 3s)',
      description:
        'Reestruturação completa de queries, otimização de banco de dados PostgreSQL e arquitetura de dados agregados em sistemas web legados críticos.',
      impactMetrics: ['Tempo de Carga: de 15s para 3s', 'Redução de 80% em Latência', 'APIs RESTful de Alta Resposta'],
      stack: ['TypeScript', 'PostgreSQL', 'Node.js', 'APIs RESTful', 'Linux'],
      githubUrl: 'https://github.com/diegoamador',
    },
    {
      id: 'saas-multitenant',
      title: 'Plataforma SaaS Multi-Tenant & IA Integration',
      category: 'saas',
      subtitle: 'Isolamento RLS Supabase & Assistentes Inteligentes (OpenAI/Gemini)',
      description:
        'Arquitetura de soluções web escaláveis com isolamento rigoroso de dados por cliente (Multi-Tenant RLS), aplicações PWA responsivas em React/Next.js e automação inteligente com assistentes de IA.',
      impactMetrics: ['Isolamento RLS de Dados', 'Integração de IA (OpenAI / Gemini)', 'Interface PWA Responsiva'],
      stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'OpenAI/Gemini APIs'],
      githubUrl: 'https://github.com/diegoamador',
    },
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projetos" className="section work-section">
      <div className="section-grid">
        <span className="section-label">02 / Projetos & Cases</span>
        <h2 className="section-heading">
          Arquiteturas que geram <em>resultados reais.</em>
        </h2>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <a
            href="https://www.linkedin.com/in/diego-amador-2305/"
            target="_blank"
            rel="noreferrer"
            className="project-card"
            key={project.id}
          >
            <div className="project-visual">
              <div className="visual-word">
                {project.category === 'iot' ? 'IoT.' : project.category === 'architecture' ? '80%.' : 'SaaS.'}
              </div>
            </div>

            <div className="project-meta">
              <span>{project.subtitle}</span>
              <span>Ver Case ↗</span>
            </div>

            <h3 className="project-title">{project.title}</h3>

            <p className="text-sm text-slate-300 font-sans mt-3 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {project.stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-[#020403] text-slate-300 font-mono text-[11px] border border-[#18291d]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

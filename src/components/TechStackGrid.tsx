import React from 'react';
import { Code2, Server, Layout, Database, Radio, Terminal, TestTube2, Brain } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const TechStackGrid: React.FC = () => {
  const { t } = useLanguage();

  const skillGroups = [
    {
      title: t('Linguagens & Backend', 'Languages & Backend'),
      icon: Code2,
      color: '#8be9fd',
      skills: ['TypeScript', 'Node.js', 'Express', 'Python', 'FastAPI', 'Go (Golang)', 'REST APIs'],
    },
    {
      title: t('Frontend & UI', 'Frontend & UI'),
      icon: Layout,
      color: '#ffb86c',
      skills: ['React 19', 'Vite', 'Tailwind CSS', 'Redux', 'TanStack Router/Query', 'HTML5 / CSS3'],
    },
    {
      title: t('IA & Fluxos Agênticos', 'AI & Agentic Workflows'),
      icon: Brain,
      color: '#f1fa8c',
      skills: ['Model Context Protocol (MCP)', 'AI Agents', 'CrewAI', 'RAG', 'Spec-Driven Dev', 'Quality Gates', 'AI Enablement'],
    },
    {
      title: t('Bancos de Dados', 'Databases & Storage'),
      icon: Database,
      color: '#bd93f9',
      skills: ['PostgreSQL', 'PocketBase', 'Supabase (RLS)', 'SQL', 'Oracle ERP'],
    },
    {
      title: t('IoT & Tempo Real', 'IoT & Real-Time'),
      icon: Radio,
      color: '#ff79c6',
      skills: ['Industrial IoT', 'MQTT (Mosquitto)', 'WebSockets', 'Edge Agents', t('Sistemas Distribuídos', 'Distributed Systems')],
    },
    {
      title: t('DevOps & CI/CD', 'DevOps & CI/CD'),
      icon: Terminal,
      color: '#8be9fd',
      skills: ['Docker & Compose', 'Kubernetes (k3s)', 'Drone CI', 'Gitea', 'Nginx', 'Portainer', 'Linux'],
    },
    {
      title: t('Automação Corporativa', 'Enterprise Automation'),
      icon: Server,
      color: '#50fa7b',
      skills: ['Power Apps', 'Power Automate', 'CI/CD Zero-Downtime', t('Provisionamento', 'Provisioning')],
    },
    {
      title: t('Engenharia & Qualidade', 'Engineering & QA'),
      icon: TestTube2,
      color: '#50fa7b',
      skills: ['Code Review', t('Mentoria Técnica', 'Tech Mentorship'), 'AI Profiling', 'Canary Checks', t('Observabilidade', 'Observability')],
    },
  ];

  return (
    <section id="stack" className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 pb-6 border-b border-[#2e303e]">
          <span className="section-label">{t('04 / DOMÍNIOS TÉCNICOS', '04 / TECHNICAL DOMAINS')}</span>
          <h2 className="section-heading mt-1">
            {t('Stack Técnica & ', 'Tech Stack & ')}
            <em>{t('Competências', 'Competencies')}</em>
          </h2>
          <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
            {t(
              'Ferramentas, linguagens e metodologias aplicadas no dia a dia para entrega contínua com rigor de engenharia.',
              'Tools, languages, and methodologies applied daily for continuous delivery with engineering rigor.'
            )}
          </p>
        </div>

        {/* 8 Skill Domains Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map((group, idx) => {
            const IconComponent = group.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => soundFx.playHover()}
                className="p-5 rounded-2xl bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] hover:border-[#8be9fd]/40 transition-all duration-200 space-y-4"
              >
                <div className="flex items-center gap-2.5 border-b border-[#2e303e] pb-3">
                  <span style={{ color: group.color }}>
                    <IconComponent size={17} />
                  </span>
                  <h3 className="text-xs font-bold font-mono text-[#f8f8f2] uppercase tracking-wider">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#13141c] text-[#cbd5e1] border border-[#2e303e]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

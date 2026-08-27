import React from 'react';
import { Code2, Server, Layout, Database, Radio, Terminal, TestTube2, Brain } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const TechStackGrid: React.FC = () => {
  const { t } = useLanguage();

  const skillGroups = [
    {
      title: t('Linguagens', 'Languages'),
      icon: Code2,
      color: '#8be9fd',
      skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      title: t('Backend & APIs', 'Backend & APIs'),
      icon: Server,
      color: '#50fa7b',
      skills: ['Node.js', 'FastAPI', 'Express', 'RESTful APIs', t('Microsserviços', 'Microservices'), t('Arquitetura Backend', 'Backend Architecture')],
    },
    {
      title: t('Frontend & UI', 'Frontend & UI'),
      icon: Layout,
      color: '#ffb86c',
      skills: ['React 19', 'Next.js', 'Vite', 'Tailwind CSS', 'Redux', 'Context API', 'PWAs'],
    },
    {
      title: t('Bancos de Dados', 'Databases & Storage'),
      icon: Database,
      color: '#bd93f9',
      skills: ['PostgreSQL', 'Supabase (RLS & Auth)', 'PocketBase', 'Redis', t('Modelagem SQL', 'SQL Data Modeling')],
    },
    {
      title: t('IoT & Tempo Real', 'IoT & Real-Time'),
      icon: Radio,
      color: '#ff79c6',
      skills: ['MQTT Broker', 'WebSockets', 'Socket.io', t('Telemetria Industrial', 'Industrial Telemetry'), t('Aquisição de Sensores', 'Sensor Data Acquisition')],
    },
    {
      title: t('DevOps & Infraestrutura', 'DevOps & Infrastructure'),
      icon: Terminal,
      color: '#8be9fd',
      skills: ['Docker', 'Docker Compose', 'Linux (Pop!_OS / Ubuntu)', 'Git', 'GitHub Actions', 'CI/CD'],
    },
    {
      title: t('Testes & Qualidade', 'Testing & QA'),
      icon: TestTube2,
      color: '#50fa7b',
      skills: ['TDD (Test-Driven Dev)', 'Vitest', t('Testes Unitários', 'Unit Tests'), t('Testes de Integração', 'Integration Tests'), 'Code Review'],
    },
    {
      title: t('IA & Metodologias', 'AI & Methodologies'),
      icon: Brain,
      color: '#f1fa8c',
      skills: ['OpenAI API', 'Gemini API', 'Prompt Engineering', 'Lean Six Sigma (Green Belt)', 'Spec-Driven Dev'],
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

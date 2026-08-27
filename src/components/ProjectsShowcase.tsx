import React from 'react';
import { ArrowUpRight, Cpu, Eye, Gamepad2 } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ProjectsShowcase: React.FC = () => {
  const { t, lang } = useLanguage();

  const projects = [
    {
      id: 'explorai',
      name: 'ExplorAI Forense',
      category: 'AI & Computer Vision',
      description: lang === 'pt'
        ? 'Aplicação web para análise forense e detecção de imagens geradas por Inteligência Artificial, utilizando algoritmos de visão computacional e modelos de machine learning para perícia digital.'
        : 'Web application for forensic analysis and AI-generated image detection, leveraging computer vision algorithms and machine learning models for digital forensics.',
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'Computer Vision'],
      icon: Eye,
      highlight: t('Detecção de Deepfakes & Visão Computacional', 'Deepfake Detection & Computer Vision'),
    },
    {
      id: 'iot-pipeline',
      name: 'Industrial IoT Telemetry Pipeline',
      category: 'Industrial IoT & Real-Time',
      description: lang === 'pt'
        ? 'Arquitetura escalável de mensageria e telemetria industrial com migração de Socket.io para MQTT broker, sustentando 99,9% de disponibilidade em mais de 100 máquinas industriais conectadas.'
        : 'Scalable messaging and telemetry architecture migrating from Socket.io to MQTT broker, maintaining 99.9% uptime across 100+ connected industrial machines.',
      stack: ['Node.js', 'MQTT Broker', 'Socket.io', 'React 19', 'Docker', 'PostgreSQL'],
      icon: Cpu,
      highlight: t('100+ Máquinas Conectadas em Tempo Real', '100+ Connected Industrial Machines'),
    },
    {
      id: 'crazy-hotel',
      name: 'Crazy Hotel',
      category: 'Full Stack / Real-Time Game',
      description: lang === 'pt'
        ? 'Jogo multiplayer em tempo real baseado em dedução social, integrando sincronização de estado com WebSockets, autenticação, persistência em tempo real e arquitetura serverless.'
        : 'Real-time multiplayer social deduction game featuring WebSocket state synchronization, secure authentication, real-time persistence, and serverless architecture.',
      stack: ['React', 'TypeScript', 'Supabase (RLS)', 'Vercel', 'Tailwind CSS'],
      icon: Gamepad2,
      highlight: t('Multiplayer Real-Time & Serverless', 'Real-Time Multiplayer & Serverless'),
    },
  ];

  return (
    <section id="projetos" className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#2e303e]">
          <div>
            <span className="section-label">{t('03 / PROJETOS EM DESTAQUE', '03 / FEATURED PROJECTS')}</span>
            <h2 className="section-heading mt-1">
              {t('Projetos & ', 'Projects & ')}
              <em>{t('Engenharia Prática', 'Hands-on Engineering')}</em>
            </h2>
            <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
              {t(
                'Aplicações desenvolvidas com foco em resolução de problemas reais, inteligência artificial, IoT e sistemas de alta vazão.',
                'Applications built with a relentless focus on real-world problem solving, AI, industrial IoT, and high-throughput systems.'
              )}
            </p>
          </div>

          <a
            href="https://github.com/DI3G0Amador"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playExecute()}
            onMouseEnter={() => soundFx.playHover()}
            className="text-xs font-mono text-[#8be9fd] hover:text-[#a6edff] flex items-center gap-1.5 self-start md:self-end no-underline"
          >
            <span>{t('Ver repositórios no GitHub', 'View repositories on GitHub')}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* 3 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.id}
                onMouseEnter={() => soundFx.playHover()}
                className="p-6 rounded-2xl bg-[#1c1d28] hover:bg-[#202230] border border-[#35384a] hover:border-[#8be9fd]/50 transition-all duration-300 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-[#13141c] text-[#8be9fd] border border-[#35384a]">
                      {project.category}
                    </span>
                    <IconComponent size={18} className="text-[#8085a2] group-hover:text-[#8be9fd] transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold font-mono text-[#f8f8f2] group-hover:text-[#8be9fd] transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#2e303e]/70">
                  <div className="text-[11px] font-mono text-[#50fa7b] font-semibold">
                    ✦ {project.highlight}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#13141c] text-[#8085a2] border border-[#2e303e]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

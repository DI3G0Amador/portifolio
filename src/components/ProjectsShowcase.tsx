import React from 'react';
import { ArrowUpRight, Cpu, Eye, Workflow } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ProjectsShowcase: React.FC = () => {
  const { t, lang } = useLanguage();

  const projects = [
    {
      id: 'synfrac',
      name: 'Synfrac',
      category: t('AI-Native Platform · P&D', 'AI-Native Platform · R&D'),
      description: lang === 'pt'
        ? 'Plataforma conectando agentes de código de IA à infraestrutura cloud automatizada: servidores MCP customizados, quality gates pré-deploy (código, schema SQL, diff review), pipelines CI/CD com canary checks, diagnósticos de logs e rollbacks versionados.'
        : 'Platform connecting AI coding agents to automated cloud infrastructure: custom MCP servers, pre-deploy quality gates (code, SQL schema, diff review), CI/CD pipelines with canary checks, container log diagnostics, and versioned rollbacks.',
      stack: ['MCP', 'AI Agents', 'Go', 'TypeScript', 'Node.js', 'Python', 'Docker', 'CI/CD'],
      icon: Workflow,
      highlight: t('Servidores MCP · Quality Gates · CI/CD & Rollbacks', 'Custom MCP Servers · Quality Gates · CI/CD & Rollbacks'),
    },
    {
      id: 'pulse-iot',
      name: 'Pulse Industrial IoT',
      category: 'Industrial IoT & DevOps',
      description: lang === 'pt'
        ? 'Evolução arquitetural da plataforma de monitoramento CNC da ROMI: reengenharia do agente edge em Node.js com execução paralela, MQTT (Mosquitto) e fila em RAM em lote, redução de 83% no carregamento web (18s → 3s) e esteira CI/CD on-premise zero-downtime.'
        : 'Architectural evolution of ROMI\'s CNC monitoring platform: re-engineered Node.js edge agent with parallel execution, MQTT (Mosquitto) and in-memory RAM batching queue, 83% web load reduction (18s → 3s), and zero-downtime on-premise CI/CD.',
      stack: ['TypeScript', 'Node.js', 'React 19', 'Redux', 'Go', 'MQTT', 'Docker', 'Drone CI'],
      icon: Cpu,
      highlight: t('99,9% Uptime · 100+ Máquinas CNC · -83% Carga', '99.9% Uptime · 100+ CNC Machines · 83% Faster'),
    },
    {
      id: 'ai-forensics',
      name: 'AI Image Forensics (ExplorAI)',
      category: 'AI Forensics & Multi-Agent',
      description: lang === 'pt'
        ? 'Sistema em Python de análise forense de imagens combinando Error Level Analysis (ELA), análise de variações de pixels, Machine Learning, LLM e validação multi-agente com CrewAI para detecção de imagens geradas por IA e adulterações.'
        : 'Python image forensics and AI-detection system combining Error Level Analysis (ELA), pixel variation analysis, Machine Learning, LLMs, and multi-agent CrewAI validation for detecting AI-generated and tampered images.',
      stack: ['Python', 'Machine Learning', 'ELA', 'CrewAI', 'Agentic Workflows', 'LLMs'],
      icon: Eye,
      highlight: t('95% de Precisão · ELA + ML + CrewAI', '95% Accuracy · ELA + ML + CrewAI'),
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

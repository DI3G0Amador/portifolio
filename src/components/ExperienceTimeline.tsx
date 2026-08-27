import React from 'react';
import { Calendar, MapPin, ChevronRight, FileDown } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ExperienceTimeline: React.FC = () => {
  const { t, lang } = useLanguage();

  const experiences = [
    {
      role: t('Desenvolvedor Full Stack (Pleno)', 'Full Stack Software Engineer (Mid-Level)'),
      company: 'ROMI S.A.',
      squad: t('Squad de Monitoramento Industrial e Telemetria de Máquinas', 'Industrial Monitoring & Machine Telemetry Squad'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: t('2026 - Presente', '2026 - Present'),
      isCurrent: true,
      highlights: lang === 'pt' ? [
        'Condução da migração da camada de comunicação em tempo real de Socket.io para arquitetura MQTT broker, assegurando 99,9% de disponibilidade em mais de 100 máquinas conectadas e aumentando a vazão de telemetria.',
        'Desenvolvimento de interfaces reativas e modulares em React 19, TypeScript e Tailwind CSS, atendendo mais de 50 operadores de fábrica com respostas em tempo real.',
        'Desenvolvimento de motor de recomendação inteligente baseado em dados de máquinas e automação de fluxos de consulta e download de faturas/boletos.',
        'Aplicação de Spec-Driven Development e ferramentas de IA para aceleração de entregas com rigor técnico em code reviews e consistência arquitetural.',
      ] : [
        'Spearheaded the real-time communication migration from Socket.io to MQTT broker architecture, ensuring 99.9% uptime across 100+ connected industrial machines and boosting telemetry throughput.',
        'Architected responsive, component-driven interfaces using React 19, TypeScript, and Tailwind CSS, serving 50+ manufacturing operators with sub-second feedback loops.',
        'Engineered an AI-driven smart recommendation engine for machine telemetry data and automated financial invoice lookup workflows, reducing operational friction.',
        'Applied Spec-Driven Development and leveraged AI coding tools to accelerate feature iteration while conducting rigorous code reviews and maintaining architectural consistency.',
      ],
      technologies: ['TypeScript', 'Node.js', 'React 19', 'Tailwind CSS', 'MQTT', 'Socket.io', 'PostgreSQL', 'Docker', 'Linux', 'AI APIs'],
    },
    {
      role: t('Analista de TI (Squad de Desenvolvimento)', 'IT Analyst (Software Development Squad)'),
      company: 'ROMI S.A.',
      squad: t('Equipe Ágil de Engenharia de Software', 'Agile Software Engineering Team'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: '2024 - 2026',
      highlights: lang === 'pt' ? [
        'Refatoração de serviços backend e consultas de banco no sistema corporativo de relatórios, reduzindo o tempo de carregamento de 15s para 3s (ganho de 80% de eficiência).',
        'Padronização do ambiente on-premise com Docker, Docker Compose e pipelines automatizados, eliminando erros manuais de deploy.',
        'Introdução de testes automatizados (TDD/Vitest), mentoria técnica de estagiários e novos membros, e condução de code reviews semanais.',
      ] : [
        'Refactored backend services and data queries in core reporting applications, reducing latency from 15s to 3s (80% improvement in load times).',
        'Standardized on-premise containerized deployment workflows using Docker, Docker Compose, and automated pipelines, eliminating manual deployment errors.',
        'Introduced automated testing practices (TDD/Vitest), mentored interns and junior engineers, and enforced weekly code reviews to reduce bug escapes.',
      ],
      technologies: ['Node.js', 'TypeScript', 'React', 'Docker', 'Docker Compose', 'Vitest', 'TDD', 'PostgreSQL', 'Git'],
    },
    {
      role: t('Analista de Suporte Técnico (Nível 2)', 'Technical Support Analyst (Tier 2)'),
      company: 'ROMI S.A.',
      squad: t('Operações de Infraestrutura e Sistemas', 'Infrastructure & Systems Operations'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: '2021 - 2024',
      highlights: lang === 'pt' ? [
        'Suporte técnico avançado (N2) a mais de 300 usuários, atuando como ponte técnica entre as áreas de negócio e as equipes de software/infraestrutura.',
        'Aplicação de metodologia Lean Six Sigma (Green Belt) para análise de causa raiz, sustentando 99,8% de disponibilidade dos sistemas de produção.',
      ] : [
        'Delivered Tier 2 technical support for 300+ industrial users, bridging communication between business units and software teams.',
        'Applied Lean Six Sigma (Green Belt) methodologies for root cause analysis, sustaining 99.8% uptime for critical factory systems.',
      ],
      technologies: ['Lean Six Sigma (Green Belt)', 'Infraestrutura de Rede', 'Gestão de Incidentes', 'Sistemas Operacionais'],
    },
    {
      role: t('Operador de Datacenter', 'Datacenter Operator'),
      company: 'ROMI S.A.',
      squad: t('Operações de Datacenter', 'Data Center Operations'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: '2018 - 2021',
      highlights: lang === 'pt' ? [
        'Monitoramento proativo da saúde de mais de 40 servidores corporativos e execução de rotinas diárias automatizadas de backup e recuperação de desastres.',
      ] : [
        'Monitored health and uptime of 40+ corporate on-premise servers and executed automated backup and disaster recovery routines.',
      ],
      technologies: ['Servidores Linux', 'Rotinas de Backup', 'Monitoramento de Servidores', 'Datacenter'],
    },
    {
      role: t('Analista de Implantação de Sistemas', 'Systems Implementation Analyst'),
      company: 'Sage',
      location: 'Americana, SP',
      period: '2014 - 2018',
      highlights: lang === 'pt' ? [
        'Implantação ponta a ponta de sistemas de automação comercial e parametrização de regras de negócio para clientes.',
        'Configuração e conformidade de módulos fiscais/financeiros de acordo com a legislação tributária brasileira.',
        'Treinamento prático de usuários e consultoria técnica operacional.',
      ] : [
        'End-to-end implementation of commercial automation software and business rules parameterization for clients.',
        'Configuration and compliance setup for fiscal and financial modules adhering to Brazilian tax regulations.',
        'Delivered hands-on user training and technical consulting to maximize software efficiency.',
      ],
      technologies: ['Implantação de Sistemas', 'Automação Comercial', 'Legislação Fiscal', 'Regras de Negócio'],
    },
    {
      role: t('Especialista em Suporte Técnico On-Site', 'On-Site Technical Support Specialist'),
      company: 'Asystec Informatica',
      location: 'Americana, SP',
      period: '2011 - 2014',
      highlights: lang === 'pt' ? [
        'Suporte técnico em campo para manutenção preventiva e corretiva de hardware, sistemas operacionais e redes locais corporativas.',
      ] : [
        'On-site technical support for preventative and corrective maintenance across hardware, software, and local networks.',
      ],
      technologies: ['Manutenção de Hardware', 'Redes Locais', 'Sistemas Operacionais', 'Atendimento Técnico'],
    },
  ];

  return (
    <section id="experiencia" className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 pb-6 border-b border-[#2e303e]">
          <span className="section-label">{t('02 / TRAJETÓRIA TÉCNICA', '02 / CAREER TIMELINE')}</span>
          <h2 className="section-heading mt-1">
            {t('Experiência ', 'Professional ')}
            <em>{t('Profissional', 'Experience')}</em>
          </h2>
          <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
            {t(
              'Mais de uma década de evolução prática: da base sólida em infraestrutura e operações até o desenvolvimento full stack e arquitetura de sistemas industriais.',
              'Over a decade of hands-on evolution: from infrastructure and operations to full-stack engineering and industrial systems architecture.'
            )}
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              onMouseEnter={() => soundFx.playHover()}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 space-y-5 ${
                exp.isCurrent
                  ? 'bg-[#1c1d28] border-[#8be9fd]/40 shadow-[0_0_20px_rgba(139,233,253,0.06)]'
                  : 'bg-[#181924] hover:bg-[#1c1d28] border-[#2e303e] hover:border-[#35384a]'
              }`}
            >
              
              {/* Header: Role & Company */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2e303e]/70 pb-4">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold font-mono text-[#f8f8f2]">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <span className="px-2 py-0.5 rounded-md bg-[#50fa7b]/15 border border-[#50fa7b]/30 text-[#50fa7b] font-mono text-[10px] font-semibold animate-pulse">
                        {t('ATUAL', 'CURRENT')}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-1 text-xs font-mono text-[#8be9fd]">
                    <span className="font-bold">{exp.company}</span>
                    {exp.squad && (
                      <>
                        <span className="text-[#8085a2]">·</span>
                        <span className="text-[#8085a2]">{exp.squad}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-[#8085a2] shrink-0">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#ffb86c]" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="hidden md:flex items-center gap-1">
                    <MapPin size={13} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                {exp.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5">
                    <ChevronRight size={14} className="text-[#8be9fd] mt-1 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#13141c] text-[#8085a2] border border-[#2e303e]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CV Download Card at the end of Experience */}
        <div className="mt-8 p-6 rounded-2xl bg-[#1c1d28] border border-[#35384a] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#13141c] border border-[#35384a] text-[#8be9fd]">
              <FileDown size={18} />
            </div>
            <div>
              <p className="font-bold text-[#f8f8f2] text-sm">
                {t('Deseja uma cópia detalhada do meu currículo?', 'Looking for a detailed copy of my resume?')}
              </p>
              <p className="text-[#8085a2] font-sans text-xs mt-0.5">
                {t(
                  'Acesse ou salve o PDF oficial com todo o histórico profissional, métricas e competências.',
                  'Access or save the official PDF with complete professional history, metrics, and skillset.'
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
            <a
              href="/diego_amador_curriculo_pt.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playExecute()}
              onMouseEnter={() => soundFx.playHover()}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-transparent hover:bg-[#50fa7b] text-[#50fa7b] hover:text-[#13141c] border border-[#50fa7b] font-bold flex items-center justify-center gap-2 transition-all no-underline shadow-[0_0_15px_rgba(80,250,123,0.1)] hover:shadow-[0_0_20px_rgba(80,250,123,0.35)]"
            >
              <FileDown size={14} />
              <span>🇧🇷 {t('Baixar CV (PT)', 'Download CV (PT)')}</span>
            </a>

            <a
              href="/diego_amador_curriculo_en.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playExecute()}
              onMouseEnter={() => soundFx.playHover()}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-transparent hover:bg-[#8be9fd] text-[#8be9fd] hover:text-[#13141c] border border-[#8be9fd] font-bold flex items-center justify-center gap-2 transition-all no-underline shadow-[0_0_15px_rgba(139,233,253,0.1)] hover:shadow-[0_0_20px_rgba(139,233,253,0.35)]"
            >
              <FileDown size={14} />
              <span>🇺🇸 {t('Download CV (EN)', 'Download CV (EN)')}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { Calendar, MapPin, ChevronRight, FileDown } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const ExperienceTimeline: React.FC = () => {
  const { t, lang } = useLanguage();

  const experiences = [
    {
      role: t('Full Stack Software Engineer', 'Full Stack Software Engineer'),
      company: 'ROMI S.A.',
      squad: t('Plataforma Pulse (Industrial IoT)', 'Pulse Platform (Industrial IoT)'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: t('Abr 2026 – Atual', 'Apr 2026 – Present'),
      isCurrent: true,
      highlights: lang === 'pt' ? [
        'Liderança técnica e arquitetural da plataforma de monitoramento Industrial IoT (Pulse), sustentando 99,9% de disponibilidade na telemetria de 100+ máquinas-ferramenta CNC ativas.',
        'Reengenharia do agente edge IoT em Node.js: substituição de pipeline linear sem logs por execução paralela observável, migração de Socket.IO para MQTT (Mosquitto) e fila em RAM com envio em lote (1 min / limite de tamanho), reduzindo requisições HTTPS à nuvem e eliminando perdas em rede fabril.',
        'Modernização de frontend (repaginação de telas, migração Bootstrap → Tailwind CSS e estado com Redux em React 19/Vite) com profiling assistido por IA, reduzindo o carregamento completo de 18s para 3s (83% de ganho).',
        'Arquitetura CI/CD e migração de Cloud Foundry para infraestrutura containerizada on-premise sem downtime (Docker Compose, Gitea com aprovações, Drone CI, Nginx e Portainer) e serviços em Go (Golang) para modernização e otimização de custos.',
        'Padronização de Spec-Driven Development e Quality Gates com IA (+30% de velocidade de entrega), entrega de emissão instantânea de 2ª via de boletos (+10% de acessos), relatórios semanais de máquinas e apresentação da plataforma a clientes na FEIMEC.',
      ] : [
        'Led technical and architectural evolution of the Pulse Industrial IoT monitoring platform, sustaining 99.9% telemetry uptime across 100+ active heavy-machinery CNC units.',
        'Re-engineered the Node.js IoT edge agent from a fragile linear script into a parallel, fully observable pipeline; migrated Socket.IO to MQTT (Mosquitto) and implemented an in-memory RAM batching queue (1-min window / size cap), cutting cloud HTTPS request load and preventing factory-network dropouts.',
        'Modernized frontend architecture (screen redesigns, Bootstrap-to-Tailwind CSS migration, and Redux state management on React 19/Vite) with AI-assisted profiling, slashing load time from 18s to 3s (83% reduction).',
        'Migrated legacy workloads from Cloud Foundry to zero-downtime containerized on-premise infrastructure (Docker Compose, Gitea approval pipelines, Drone CI, Nginx, Portainer) and built Go (Golang) services for infrastructure modernization and cost optimization.',
        'Standardized Spec-Driven Development and AI quality gates (+30% delivery velocity), shipped instant PDF invoice retrieval (+10% platform traffic) and weekly machine reports, and presented the platform to clients at FEIMEC.',
      ],
      technologies: ['TypeScript', 'Node.js', 'React 19', 'Vite', 'Tailwind CSS', 'Redux', 'Go (Golang)', 'MQTT (Mosquitto)', 'Docker', 'Drone CI', 'Gitea', 'Nginx', 'Portainer'],
    },
    {
      role: t('Systems Automation & AI Specialist', 'Systems Automation & AI Specialist'),
      company: 'ROMI S.A.',
      squad: t('IA Generativa & Automação Corporativa', 'Generative AI & Corporate Automation'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: t('Abr 2024 – Abr 2026', 'Apr 2024 – Apr 2026'),
      highlights: lang === 'pt' ? [
        'Pioneirismo em IA generativa na empresa: criação de chats departamentais (GPT), estudos de arquitetura RAG para base de conhecimento interna, webinars e treinamentos corporativos.',
        'Desenvolvimento de aplicações internas com Power Apps e Power Automate eliminando gargalos manuais, conquistando convite executivo para o lab de produto IoT (Pulse) com React e Node.js.',
        'Mentoria técnica de 4 desenvolvedores e estagiários (incluindo Redux e boas práticas), conduzindo Code Reviews semanais e automação de provisionamento de infraestrutura de suporte.',
      ] : [
        'Pioneered internal Generative AI adoption: built custom departmental GPT assistants, researched RAG architectures for corporate knowledge bases, and hosted company-wide AI webinars and training.',
        'Developed internal applications with Microsoft Power Apps and Power Automate to eliminate manual bottlenecks, earning executive sponsorship to join the Pulse IoT startup-style product lab with React and Node.js.',
        'Mentored 4 developers and interns (including Redux and clean architecture practices), led weekly code reviews, and automated workstation provisioning and fleet monitoring.',
      ],
      technologies: ['Generative AI', 'RAG', 'Power Apps', 'Power Automate', 'React', 'Node.js', 'Redux', 'Code Review', t('Mentoria', 'Mentorship')],
    },
    {
      role: t('Analista de Suporte N2 & Operações de Data Center', 'Tier 2 IT Support & Data Center Operations'),
      company: 'ROMI S.A.',
      squad: t('Infraestrutura, Data Center & Operações', 'Infrastructure, Data Center & Operations'),
      location: 'Santa Bárbara d\'Oeste, SP',
      period: t('Mai 2018 – Abr 2024', 'May 2018 – Apr 2024'),
      highlights: lang === 'pt' ? [
        'Operação e monitoramento proativo de Data Center (40+ servidores), bancos de dados e logs de backup com 99,8% de disponibilidade, além de gestão de acessos (IAM) e suporte ao ERP Oracle.',
        'Progressão por duas promoções (Suporte em Campo → Suporte Interno Nível 2) resolvendo incidentes complexos dentro do SLA e criando os primeiros treinamentos corporativos com avatares de IA da empresa.',
      ] : [
        'Managed 24/7 Data Center operations (40+ servers), database health, backup logs, and corporate access governance (IAM) with 99.8% uptime, while supporting Oracle ERP users and critical root-cause escalations.',
        'Earned two internal promotions (Field Support → Tier 2 Internal Support), resolving complex incidents within SLAs and pioneering ROMI\'s first AI-avatar corporate training materials.',
      ],
      technologies: [t('Data Center (40+ Servidores)', 'Data Center (40+ Servers)'), 'Linux', 'Oracle ERP', 'IAM', 'Backup & DR', 'SLA / N2', t('Avatares de IA', 'AI Avatars')],
    },
    {
      role: t('Analista de Implantação de Sistemas', 'Systems Implementation Analyst'),
      company: t('Sage (antiga Folhamatic / atual AO3)', 'Sage (formerly Folhamatic / now AO3)'),
      location: 'Americana, SP',
      period: t('Mar 2014 – Fev 2018', 'Mar 2014 – Feb 2018'),
      highlights: lang === 'pt' ? [
        'Evolução de Suporte Nível 2 para implantação consultiva ponta a ponta de ERPs e sistemas fiscais/faturamento sob metas de entrega.',
        'Diagnóstico de falhas em produção e reporte estruturado de bugs para o time de desenvolvimento.',
      ] : [
        'Progressed from Tier 2 Support to end-to-end ERP and Brazilian fiscal/billing systems implementation under delivery targets.',
        'Diagnosed production issues and escalated structured bug reports to engineering.',
      ],
      technologies: ['ERP', t('Sistemas Fiscais', 'Fiscal Systems'), t('Faturamento', 'Billing Systems'), t('Implantação Consultiva', 'Consultative Implementation'), t('Diagnóstico de Produção', 'Production Diagnostics')],
    },
    {
      role: t('Especialista em Suporte Técnico On-Site', 'On-Site Technical Support Specialist'),
      company: 'Asystec Informática',
      location: 'Americana, SP',
      period: '2011 – 2014',
      highlights: lang === 'pt' ? [
        'Suporte técnico em campo para manutenção preventiva e corretiva de hardware, sistemas operacionais e redes locais corporativas, construindo a base prática de infraestrutura.',
      ] : [
        'On-site technical support for preventative and corrective maintenance across hardware, operating systems, and corporate local networks, establishing a strong infrastructure foundation.',
      ],
      technologies: ['Hardware', t('Redes Locais', 'Local Networks'), t('Sistemas Operacionais', 'Operating Systems'), t('Suporte On-Site', 'On-Site Support')],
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
              'Mais de 15 anos de evolução prática: de operações de Data Center e implantação de ERPs até produtos digitais, Industrial IoT e fluxos agênticos de IA.',
              'Over 15 years of hands-on evolution: from Data Center operations and ERP implementations to digital products, Industrial IoT, and agentic AI workflows.'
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
              href="/Curriculo_Diego_Amador_PT-BR.pdf"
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
              href="/Resume_Diego_Amador_EN.pdf"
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

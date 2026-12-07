import { createFileRoute } from '@tanstack/react-router';
import { Terminal, Cpu, BookOpen, Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../components/Icons';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const Route = createFileRoute('/sobre')({
  component: SobrePage,
});

function SobrePage() {
  const { t } = useLanguage();

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto space-y-12 bg-[#13141c]">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#1c1d28] border border-[#2e303e] text-[#50fa7b] font-mono text-xs">
          <Terminal size={13} />
          <span>{t('PERFIL // FULL STACK, AI & INDUSTRIAL IOT', 'PROFILE // FULL STACK, AI & INDUSTRIAL IOT')}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold font-mono text-[#f8f8f2] tracking-tight">
          Diego Luiz Amador da Silva
        </h1>
        <p className="text-[#8be9fd] font-mono text-xs uppercase tracking-wider">
          {t(
            'Full Stack & AI Engineer · ROMI S.A. (Pulse IoT) · 15+ Anos em Tecnologia',
            'Full Stack & AI-Native Engineer · ROMI S.A. (Pulse IoT) · 15+ Years in Tech'
          )}
        </p>
        <p className="text-slate-300 font-sans text-base leading-relaxed max-w-2xl mx-auto pt-2">
          {t(
            'Evolução de operações de Data Center e implantação de ERPs para arquitetura de produtos digitais, Industrial IoT em 100+ máquinas CNC e fluxos agênticos de IA com MCP, TypeScript, Node.js, React, Python e Go.',
            'Bridging Data Center operations and ERP implementations with digital product architecture, Industrial IoT across 100+ CNC machines, and agentic AI workflows using MCP, TypeScript, Node.js, React, Python, and Go.'
          )}
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Core Technical Impact */}
        <div className="p-6 md:p-8 rounded-xl bg-[#1c1d28] border border-[#2e303e] space-y-5">
          <h2 className="text-xl font-bold font-mono text-[#f8f8f2] flex items-center gap-2.5 border-b border-[#2e303e] pb-3.5">
            <Cpu className="text-[#8be9fd]" size={20} />
            <span>{t('Frentes de Atuação', 'Core Engineering Focus')}</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1.5">
              <span className="text-[#50fa7b] font-bold text-xs block">⚡ 83% PERFORMANCE</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                {t(
                  'Modernização frontend (Bootstrap → Tailwind + Redux em React 19/Vite) com profiling assistido por IA, reduzindo carga de 18s para 3s.',
                  'Frontend modernization (Bootstrap → Tailwind + Redux on React 19/Vite) with AI-assisted profiling, cutting load time from 18s to 3s.'
                )}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1.5">
              <span className="text-[#8be9fd] font-bold text-xs block">📡 INDUSTRIAL IOT</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                {t(
                  'Agente edge em Node.js paralelo com MQTT (Mosquitto) e fila em RAM em lote, mantendo 99,9% de uptime em 100+ máquinas CNC.',
                  'Parallel Node.js edge agent with MQTT (Mosquitto) and in-memory RAM batching queue, sustaining 99.9% uptime across 100+ CNC machines.'
                )}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1.5">
              <span className="text-[#ffb86c] font-bold text-xs block">🤖 AI & DEVOPS</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                {t(
                  'Spec-Driven Dev, servidores MCP, CrewAI, RAG, serviços em Go e esteira CI/CD on-premise zero-downtime (Docker, Gitea, Drone CI, Nginx).',
                  'Spec-Driven Dev, MCP servers, CrewAI, RAG, Go services, and zero-downtime on-premise CI/CD (Docker, Gitea, Drone CI, Nginx).'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Education & Mentorship */}
        <div className="p-6 md:p-8 rounded-xl bg-[#1c1d28] border border-[#2e303e] space-y-5">
          <h2 className="text-xl font-bold font-mono text-[#f8f8f2] flex items-center gap-2.5 border-b border-[#2e303e] pb-3.5">
            <BookOpen className="text-[#8be9fd]" size={20} />
            <span>{t('Formação Acadêmica', 'Education')}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1">
              <span className="text-[#8be9fd] font-bold block">{t('PÓS-GRADUAÇÃO', 'POSTGRADUATE')}</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">{t('Arquitetura de Software', 'Software Architecture')}</span>
              <span className="text-[#8085a2] text-[11px]">{t('Instituto Faculeste (Ago 2026 – Atual)', 'Instituto Faculeste (Aug 2026 – Present)')}</span>
            </div>

            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1">
              <span className="text-[#50fa7b] font-bold block">{t('TECNÓLOGO', 'B.TECH.')}</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">{t('Tecnologia da Informação', 'Information Technology')}</span>
              <span className="text-[#8085a2] text-[11px]">FATEC Americana (2012 – 2016)</span>
            </div>

            <div className="p-4 rounded-lg bg-[#13141c] border border-[#2e303e] space-y-1">
              <span className="text-[#ffb86c] font-bold block">{t('TÉCNICO', 'TECHNICAL DEGREE')}</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">{t('Técnico em Informática', 'Computer Science')}</span>
              <span className="text-[#8085a2] text-[11px]">ETEC Polivalente de Americana (2010 – 2011)</span>
            </div>
          </div>
        </div>

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="https://www.linkedin.com/in/diego-amador-2305/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-contact no-underline font-bold"
            onClick={() => soundFx.playExecute()}
          >
            <LinkedinIcon size={15} />
            <span>LINKEDIN ➔</span>
          </a>

          <a
            href="https://github.com/DI3G0Amador"
            target="_blank"
            rel="noopener noreferrer"
            className="header-contact no-underline font-bold text-[#50fa7b] border-[#50fa7b]"
            onClick={() => soundFx.playExecute()}
          >
            <GithubIcon size={15} />
            <span>GITHUB ➔</span>
          </a>

          <a
            href="mailto:diego.amador@outlook.com"
            className="header-contact no-underline font-bold text-[#f8f8f2] border-[#35384a]"
            onClick={() => soundFx.playExecute()}
          >
            <Mail size={15} />
            <span>diego.amador@outlook.com</span>
          </a>
        </div>

      </div>

    </div>
  );
}

import { createFileRoute } from '@tanstack/react-router';
import { Terminal, Cpu, BookOpen, Mail } from 'lucide-react';
import { LinkedinIcon } from '../components/Icons';
import { soundFx } from '../utils/audio';

export const Route = createFileRoute('/sobre')({
  component: SobrePage,
});

function SobrePage() {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto space-y-12 bg-[#14151e]">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#1f202b] border border-[#363847] text-[#50fa7b] font-mono text-xs">
          <Terminal size={13} />
          <span>PERFIL // ENGENHARIA DE SOFTWARE & IOT</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold font-mono text-[#f8f8f2] tracking-tight">
          Diego Amador
        </h1>
        <p className="text-[#6272a4] font-mono text-xs uppercase tracking-wider">
          Engenheiro de Software Full Stack · Romi Squad
        </p>
        <p className="text-slate-300 font-sans text-base leading-relaxed max-w-2xl mx-auto pt-2">
          Atuação no desenvolvimento e modernização de sistemas web, telemetria IoT em ambiente industrial e arquitetura de dados escaláveis.
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Core Technical Impact */}
        <div className="p-6 md:p-8 rounded-xl bg-[#1f202b] border border-[#363847] space-y-5">
          <h2 className="text-xl font-bold font-mono text-[#f8f8f2] flex items-center gap-2.5 border-b border-[#363847] pb-3.5">
            <Cpu className="text-[#8be9fd]" size={20} />
            <span>Frentes de Atuação</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1.5">
              <span className="text-[#50fa7b] font-bold text-xs block">⚡ PERFORMANCE</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                Otimização de banco de dados e consultas com redução de 15s para 3s em relatórios críticos.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1.5">
              <span className="text-[#8be9fd] font-bold text-xs block">📡 TELEMETRIA IOT</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                Comunicação MQTT e mensageria em tempo real para monitoramento industrial contínuo.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1.5">
              <span className="text-[#ffb86c] font-bold text-xs block">☁️ BACKEND & SAAS</span>
              <p className="text-slate-300 font-sans text-xs leading-relaxed">
                Modelagem de APIs RESTful, isolamento de dados com Supabase RLS e frontend moderno.
              </p>
            </div>
          </div>
        </div>

        {/* Education & Mentorship */}
        <div className="p-6 md:p-8 rounded-xl bg-[#1f202b] border border-[#363847] space-y-5">
          <h2 className="text-xl font-bold font-mono text-[#f8f8f2] flex items-center gap-2.5 border-b border-[#363847] pb-3.5">
            <BookOpen className="text-[#8be9fd]" size={20} />
            <span>Formação</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1">
              <span className="text-[#8be9fd] font-bold block">PÓS-GRADUAÇÃO</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">Arquitetura de Software</span>
              <span className="text-[#6272a4] text-[11px]">FACUMINAS (Em andamento)</span>
            </div>

            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1">
              <span className="text-[#50fa7b] font-bold block">GRADUAÇÃO</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">Tecnologia</span>
              <span className="text-[#6272a4] text-[11px]">Fatec Americana</span>
            </div>

            <div className="p-4 rounded-lg bg-[#14151e] border border-[#363847] space-y-1">
              <span className="text-[#ffb86c] font-bold block">ATUAÇÃO</span>
              <span className="text-[#f8f8f2] font-semibold block text-xs">Romi Squad</span>
              <span className="text-[#6272a4] text-[11px]">IoT & Sistemas Industriais</span>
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
            href="mailto:diego.amador@outlook.com"
            className="header-contact no-underline font-bold text-[#f8f8f2] border-[#363847]"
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

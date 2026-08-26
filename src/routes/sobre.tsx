import { createFileRoute } from '@tanstack/react-router';
import { Terminal, Cpu, Award, BookOpen, Mail } from 'lucide-react';
import { LinkedinIcon } from '../components/Icons';
import { soundFx } from '../utils/audio';

export const Route = createFileRoute('/sobre')({
  component: SobrePage,
});

function SobrePage() {
  return (
    <div className="pt-36 pb-24 px-4 lg:px-12 max-w-7xl mx-auto space-y-16 bg-[#020403]">
      
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#070e0a] border border-[#18291d] text-[#00ff66] font-mono text-xs">
          <Terminal size={14} />
          <span>PERFIL PROFISSIONAL // ARQUITETO DE SOFTWARE & IOT</span>
        </div>
        <h1 className="text-4xl lg:text-6xl font-extrabold font-display text-white">
          Diego Amador
        </h1>
        <p className="text-[#80aa8e] font-mono text-sm uppercase tracking-wider">
          Engenheiro & Arquiteto de Software Full Stack · Romi Squad Especializada
        </p>
        <p className="text-slate-200 font-sans text-lg leading-relaxed font-normal max-w-3xl mx-auto">
          Engenheiro e Arquiteto de Software Full Stack com sólida atuação em aplicações web de alta performance, IoT Industrial e integração de Inteligência Artificial. Integrante de squad especializada na Romi voltada para a modernização de sistemas críticos de monitoramento de máquinas e relatórios industriais.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Core Technical Impact */}
        <div className="p-8 rounded-lg bg-[#070d09] border border-[#18291d] space-y-6">
          <h2 className="text-2xl font-bold font-display text-white flex items-center gap-3 border-b border-[#18291d] pb-4">
            <Cpu className="text-[#00ff66]" size={24} />
            <span>Arquitetura & Impacto Técnico</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-5 rounded bg-[#020403] border border-[#18291d] space-y-2">
              <span className="text-[#00ff66] font-bold text-sm block">⚡ OTIMIZAÇÃO 80%</span>
              <p className="text-slate-300 font-sans text-sm">
                Reengenharia de aplicações legadas reduzindo o tempo de carregamento de dados de 15s para 3s.
              </p>
            </div>

            <div className="p-5 rounded bg-[#020403] border border-[#18291d] space-y-2">
              <span className="text-[#00ff61] font-bold text-sm block">📡 ESCALABILIDADE IOT</span>
              <p className="text-slate-300 font-sans text-sm">
                Migração arquitetural de Socket.io para MQTT em dados de máquinas industriais de alta vazão.
              </p>
            </div>

            <div className="p-5 rounded bg-[#020403] border border-[#18291d] space-y-2">
              <span className="text-emerald-400 font-bold text-sm block">☁️ SOLUÇÕES SAAS</span>
              <p className="text-slate-300 font-sans text-sm">
                Arquitetura de sistemas web escaláveis com isolamento de dados (Multi-Tenant), APIs RESTful e PWA.
              </p>
            </div>
          </div>
        </div>

        {/* AI & Automation */}
        <div className="p-8 rounded-lg bg-[#070d09] border border-[#18291d] space-y-4">
          <h2 className="text-xl font-bold font-display text-white flex items-center gap-3">
            <Award className="text-[#00ff66]" size={22} />
            <span>Desenvolvimento & Inteligência Artificial</span>
          </h2>
          <p className="text-slate-300 font-sans text-base leading-relaxed">
            Aplicação prática de Inteligência Artificial (APIs OpenAI e Gemini, Prompt Engineering e assistentes de código) para acelerar a entrega de rotinas, automatizar fluxos operacionais com Power Apps e focar na resolução de desafios complexos de arquitetura.
          </p>
        </div>

        {/* Education & Mentorship */}
        <div className="p-8 rounded-lg bg-[#070d09] border border-[#18291d] space-y-6">
          <h2 className="text-xl font-bold font-display text-white flex items-center gap-3 border-b border-[#18291d] pb-4">
            <BookOpen className="text-[#00ff66]" size={22} />
            <span>Formação & Mentoria</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-4 rounded bg-[#020403] border border-[#18291d]">
              <span className="text-[#00ff66] font-bold block mb-1">PÓS-GRADUAÇÃO</span>
              <span className="text-slate-200 font-semibold block">Arquitetura de Software</span>
              <span className="text-slate-400">FACUMINAS (Em andamento)</span>
            </div>

            <div className="p-4 rounded bg-[#020403] border border-[#18291d]">
              <span className="text-[#00ff66] font-bold block mb-1">GRADUAÇÃO</span>
              <span className="text-slate-200 font-semibold block">Tecnologia</span>
              <span className="text-slate-400">Fatec Americana</span>
            </div>

            <div className="p-4 rounded bg-[#020403] border border-[#18291d]">
              <span className="text-[#00ff66] font-bold block mb-1">MENTORIA TÉCNICA</span>
              <span className="text-slate-200 font-semibold block">Liderança de Estagiários</span>
              <span className="text-slate-400">Boas práticas, arquitetura & code reviews</span>
            </div>
          </div>
        </div>

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href="https://www.linkedin.com/in/diego-amador-2305/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-contact no-underline font-bold"
            onClick={() => soundFx.playExecute()}
          >
            <LinkedinIcon size={16} />
            <span>CONECTAR NO LINKEDIN ➔</span>
          </a>

          <a
            href="mailto:diego.amador@outlook.com"
            className="header-contact no-underline font-bold text-slate-200 border-slate-700"
            onClick={() => soundFx.playExecute()}
          >
            <Mail size={16} />
            <span>diego.amador@outlook.com</span>
          </a>
        </div>

      </div>

    </div>
  );
}

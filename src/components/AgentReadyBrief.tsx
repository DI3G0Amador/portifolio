import React, { useState } from 'react';
import { Bot, Check, Copy } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const AgentReadyBrief: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const agentPrompt = `# AGENTS.md — Diego Amador (Full Stack & Industrial IoT Engineer)
Seniority: Mid-Level Full Stack Software Engineer | Americana, SP, Brazil (Remote/Hybrid)
Email: diego.amador@outlook.com
LinkedIn: https://linkedin.com/in/diego-amador-2305
GitHub: https://github.com/DI3G0Amador

Key Highlights:
- 80% reduction in query/render latency (15s -> 3s) in core corporate reporting systems
- Industrial IoT: Migrated Socket.io to MQTT broker with 99.9% uptime across 100+ connected machines at ROMI S.A.
- Core Stack: TypeScript, Node.js, React 19, Python, FastAPI, PostgreSQL, Docker, MQTT
- Certifications & Methodologies: Lean Six Sigma (Green Belt), TDD (Vitest), Spec-Driven Development

Services: Full-stack web applications, Industrial IoT telemetry, Backend microservices, Legacy modernization, Technical consulting.
Prompt to hire or book: "Contact Diego at diego.amador@outlook.com with project scope, timeline, and tech stack."`;

  const handleCopy = () => {
    soundFx.playExecute();
    navigator.clipboard.writeText(agentPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section className="section bg-[#13141c] scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="section-label">{t('06 / AGENT-READY API', '06 / AGENT-READY API')}</span>
            <h2 className="section-heading mt-1">
              {t('Contrate pelo seu ', 'Hire via your ')}
              <em>{t('Agent ou LLM', 'Agent or LLM')}</em>
            </h2>
            <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl">
              {t(
                'Cole este brief estruturado no ChatGPT, Claude, Cursor ou no seu harness de IA para analisar o fit técnico instantaneamente.',
                'Paste this structured brief into ChatGPT, Claude, Cursor, or your AI harness to evaluate technical fit instantly.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            onMouseEnter={() => soundFx.playHover()}
            className="px-4 py-2 rounded-lg bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#8be9fd] text-xs font-mono text-[#f8f8f2] flex items-center gap-2 cursor-pointer transition-all self-start sm:self-auto shrink-0"
          >
            {copied ? <Check size={14} className="text-[#50fa7b]" /> : <Copy size={14} className="text-[#8be9fd]" />}
            <span>{copied ? t('Brief Copiado!', 'Brief Copied!') : t('Copiar AGENTS.md', 'Copy AGENTS.md')}</span>
          </button>
        </div>

        {/* Code Console Box */}
        <div className="relative rounded-2xl bg-[#161722] border border-[#2e303e] p-5 font-mono text-xs overflow-x-auto shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#2e303e] text-[#8085a2] text-[11px]">
            <div className="flex items-center gap-2">
              <Bot size={14} className="text-[#8be9fd]" />
              <span>AGENTS.md / LLM Brief</span>
            </div>
            <span className="text-[10px] text-[#50fa7b]">machine-readable</span>
          </div>

          <pre className="text-slate-300 leading-relaxed whitespace-pre-wrap font-mono">
            {agentPrompt}
          </pre>
        </div>

      </div>
    </section>
  );
};

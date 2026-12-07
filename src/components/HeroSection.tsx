import React from 'react';
import { LinkedinIcon, GithubIcon } from './Icons';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    {
      number: '83%',
      label: t('Redução no carregamento web (18s → 3s)', 'Web load time reduction (18s → 3s)'),
    },
    {
      number: t('99,9%', '99.9%'),
      label: t('Disponibilidade em 100+ máquinas CNC (Pulse IoT)', 'Uptime across 100+ CNC machines (Pulse IoT)'),
    },
    {
      number: '+30%',
      label: t('Velocidade de entrega com Spec-Driven Dev & IA', 'Delivery velocity via Spec-Driven Dev & AI'),
    },
  ];

  return (
    <section className="hero-section pt-24 pb-12 flex flex-col justify-center max-w-5xl mx-auto">
      
      {/* Classic Eyebrow */}
      <div className="eyebrow">
        {t('15+ Anos em Tecnologia · Americana, SP, Brasil', '15+ Years in Technology · Americana, SP, Brazil')}
      </div>

      {/* Main Title & Socials */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <h1 className="hero-title mb-0">
          {t('Full Stack & ', 'Full Stack & ')}
          <em>{t('AI Engineer', 'AI-Native Software Engineer')}</em>
        </h1>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/DI3G0Amador"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playExecute()}
            onMouseEnter={() => soundFx.playHover()}
            className="p-3 rounded-lg bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#8be9fd]/50 text-[#8085a2] hover:text-[#f8f8f2] transition-all"
            title="GitHub"
          >
            <GithubIcon size={16} />
          </a>

          <a
            href="https://linkedin.com/in/diego-amador-2305"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playExecute()}
            onMouseEnter={() => soundFx.playHover()}
            className="p-3 rounded-lg bg-[#1c1d28] hover:bg-[#222433] border border-[#35384a] hover:border-[#8be9fd]/50 text-[#8085a2] hover:text-[#8be9fd] transition-all"
            title="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
        </div>
      </div>

      {/* Intro Summary */}
      <p className="hero-intro mt-6">
        {t(
          'Engenheiro de Software Full Stack & AI Enablement evoluindo de operações de Data Center e ERPs para produtos digitais, Industrial IoT (plataforma Pulse) e fluxos agênticos com MCP, TypeScript, Node.js, React, Python e Go.',
          'Full Stack & AI-Native Software Engineer bridging Data Center & ERP roots with modern digital products, Industrial IoT (Pulse platform), and agentic AI workflows using MCP, TypeScript, Node.js, React, Python, and Go.'
        )}
      </p>

      {/* Core Metrics */}
      <div className="stats mt-8">
        {stats.map((item, idx) => (
          <div key={idx} className="stat-card" onMouseEnter={() => soundFx.playHover()}>
            <span className="stat-number">{item.number}</span>
            <span className="stat-label">{item.label}</span>
          </div>
        ))}
      </div>

    </section>
  );
};

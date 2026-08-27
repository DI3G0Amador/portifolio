import React from 'react';
import { LinkedinIcon, GithubIcon } from './Icons';
import { soundFx } from '../utils/audio';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="hero-section pt-24 pb-12 flex flex-col justify-center max-w-5xl mx-auto">
      
      {/* Classic Eyebrow */}
      <div className="eyebrow">
        {t('Engenheiro & Arquiteto de Software · Americana, SP, Brasil', 'Software Engineer & Architect · Americana, SP, Brazil')}
      </div>

      {/* Main Title & Socials */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <h1 className="hero-title mb-0">
          {t('Desenvolvedor Full Stack & ', 'Full Stack Developer & ')}
          <em>{t('Engenheiro de Software', 'Software Engineer')}</em>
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

    </section>
  );
};

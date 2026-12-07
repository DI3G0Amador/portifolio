import React from 'react';
import { Link } from '@tanstack/react-router';
import { soundFx } from '../utils/audio';
import { TopMarquee } from './TopMarquee';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  onToggleTerminal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleTerminal }) => {
  const { lang, setLang, t } = useLanguage();

  const scrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    soundFx.playExecute();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <>
      <TopMarquee />
      <header className="site-header">
        <div className="header-inner">
          
          {/* Logo Wordmark */}
          <Link to="/" className="wordmark" onMouseEnter={() => soundFx.playHover()}>
            DIEGO AMADOR <span>{t('FULL STACK · AI · IOT', 'FULL STACK · AI · IOT')}</span>
          </Link>

          {/* Navigation Links */}
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#servicos" onClick={(e) => scrollTo('servicos', e)} onMouseEnter={() => soundFx.playHover()}>
              {t('Serviços', 'Services')}
            </a>
            <a href="#experiencia" onClick={(e) => scrollTo('experiencia', e)} onMouseEnter={() => soundFx.playHover()}>
              {t('Experiência', 'Experience')}
            </a>
            <a href="#projetos" onClick={(e) => scrollTo('projetos', e)} onMouseEnter={() => soundFx.playHover()}>
              {t('Projetos', 'Projects')}
            </a>
            <a href="#stack" onClick={(e) => scrollTo('stack', e)} onMouseEnter={() => soundFx.playHover()}>
              {t('Stack', 'Tech Stack')}
            </a>
            <a href="#contato" onClick={(e) => scrollTo('contato', e)} onMouseEnter={() => soundFx.playHover()}>
              {t('Contato', 'Contact')}
            </a>
          </nav>

          {/* Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher Button [ PT | EN ] */}
            <div className="flex items-center p-1 rounded-lg bg-[#161722] border border-[#2e303e] font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer font-bold ${
                  lang === 'pt'
                    ? 'bg-[#8be9fd] text-[#13141c] shadow-[0_0_10px_rgba(139,233,253,0.3)]'
                    : 'text-[#8085a2] hover:text-[#f8f8f2]'
                }`}
                title="Português"
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer font-bold ${
                  lang === 'en'
                    ? 'bg-[#8be9fd] text-[#13141c] shadow-[0_0_10px_rgba(139,233,253,0.3)]'
                    : 'text-[#8085a2] hover:text-[#f8f8f2]'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {/* Interactive Terminal Button */}
            {onToggleTerminal && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playExecute();
                  onToggleTerminal();
                }}
                onMouseEnter={() => soundFx.playHover()}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#161722] hover:bg-[#1f202f] border border-[#2e303e] hover:border-[#8be9fd] text-[#8085a2] hover:text-[#8be9fd] font-mono text-[11px] cursor-pointer transition-all"
                title="Abrir Terminal Interativo"
              >
                <span>&gt;_</span>
                <span>Terminal</span>
              </button>
            )}

            {/* Direct Contact Button */}
            <a
              className="header-contact font-mono"
              href="#contato"
              onClick={(e) => scrollTo('contato', e)}
              onMouseEnter={() => soundFx.playHover()}
            >
              <span>{t('Vamos conversar', "Let's talk")}</span>
              <span>↗</span>
            </a>

          </div>

        </div>
      </header>
    </>
  );
};

import React from 'react';
import { Link } from '@tanstack/react-router';
import { soundFx } from '../utils/audio';
import { TopMarquee } from './TopMarquee';

export const Header: React.FC<{ onToggleTerminal?: () => void }> = ({ onToggleTerminal }) => (
  <>
    <TopMarquee />
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="wordmark" onMouseEnter={() => soundFx.playHover()}>
          DIEGO AMADOR <span>SOFTWARE ARCHITECT</span>
        </Link>

        <nav className="main-nav" aria-label="Navegação principal">
          <a href="/#sobre">Sobre</a>
          <a href="/#especialidades">Especialidades</a>
          <a href="/#arquitetura">Dimensionamento</a>
          <a href="/#projetos">Projetos</a>
        </nav>

        <div className="flex items-center gap-3">
          {onToggleTerminal && (
            <button 
              className="header-contact cursor-pointer text-xs" 
              onClick={onToggleTerminal}
              onMouseEnter={() => soundFx.playHover()}
            >
              &gt;_ TERMINAL
            </button>
          )}
          <a className="header-contact font-mono" href="/#contato" onMouseEnter={() => soundFx.playHover()}>
            Vamos conversar <span>↗</span>
          </a>
        </div>
      </div>
    </header>
  </>
);


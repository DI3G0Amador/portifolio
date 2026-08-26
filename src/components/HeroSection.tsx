import React, { useState } from 'react';
import { TypewriterText } from './TypewriterText';

export const HeroSection: React.FC<{ onOpenTerminal?: () => void }> = ({ onOpenTerminal }) => {
  const [titleDone, setTitleDone] = useState(false);

  const introQuote =
    "Com o avanço da inteligência artificial, tirar um MVP do papel ficou rápido. O verdadeiro desafio surge no dia seguinte: garantir segurança, alto desempenho e escalabilidade quando os usuários chegam. Arqujeto sistemas de IA prontos para crescer sem comprometer a sua operação.";

  return (
    <>
      <section className="hero-section">
        <div className="eyebrow">Arquiteto de Software · São Paulo, Brasil</div>
        
        <h1 className="hero-title">
          <TypewriterText
            text="Sistemas que pensam. Infraestrutura que escala."
            speed={22}
            playSound={false}
            onComplete={() => setTitleDone(true)}
            showCursor={!titleDone}
          />
        </h1>

        <div className="hero-bottom">
          <div className="hero-intro">
            {titleDone ? (
              <TypewriterText
                text={introQuote}
                speed={12}
                delay={100}
                playSound={false}
                showCursor={true}
              />
            ) : (
              <span className="opacity-20 font-mono">Carregando parâmetros de arquitetura...</span>
            )}
          </div>

          <div className="hero-aside">
            <span className="microcopy">
              Arquitetura · IoT · IA & Cloud<br />
              Estrutura segura & escalável para o próximo estágio.
            </span>

            <div className="flex items-center gap-3">
              {onOpenTerminal && (
                <button
                  onClick={onOpenTerminal}
                  className="header-contact cursor-pointer text-xs font-mono"
                  title="Abrir CLI Terminal"
                >
                  &gt;_ CLI
                </button>
              )}
              <a className="circle-arrow" href="#sobre" aria-label="Conheça o trabalho">
                ↓
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};


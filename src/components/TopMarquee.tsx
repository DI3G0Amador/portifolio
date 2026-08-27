import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const TopMarquee: React.FC = () => {
  const { lang } = useLanguage();

  const content = (
    <span className="ticker-segment">
      {lang === 'pt' ? (
        <>
          Otimização de Performance 80% <strong>✦</strong> TypeScript & Python <strong>✦</strong> Sistemas de IA <strong>✦</strong> Infraestrutura que Escala <strong>✦</strong> Romi Squad IoT <strong>✦</strong>
        </>
      ) : (
        <>
          80% Latency Reduction <strong>✦</strong> TypeScript & Python <strong>✦</strong> AI Systems <strong>✦</strong> Scalable Infrastructure <strong>✦</strong> Romi IoT Squad <strong>✦</strong>
        </>
      )}
    </span>
  );

  return (
    <div className="ticker top-ticker" aria-label="Destaques">
      <div className="ticker-track">
        {content}
        {content}
        {content}
        {content}
      </div>
    </div>
  );
};
